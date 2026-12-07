
const disclosureTemplate = document.createElement("template");

disclosureTemplate.innerHTML = `
  <style>
    :host {
      display: block;
      color: var(--color-fg);
      background: var(--color-surface);

      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-lg);

      overflow: hidden;
    }

    .trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-md);

      width: 100%;
      padding: var(--space-md);

      color: var(--color-fg);
      background: var(--color-surface);

      border: none;

      font-family: var(--font-family);
      font-size: var(--font-size-md);
      font-weight: 600;
      text-align: left;

      cursor: pointer;

      transition:
        background-color var(--duration-fast) var(--ease-standard),
        color var(--duration-fast) var(--ease-standard),
        transform var(--duration-fast) var(--ease-standard);
    }

    .trigger:hover:not(:disabled) {
      color: var(--infinitus-verdant-deep);
      background: var(--color-bg);
    }

    .trigger:focus-visible {
      outline: 3px solid var(--color-focus);
      outline-offset: -3px;
    }

    .trigger:active:not(:disabled) {
      transform: scale(0.99);
    }

    .trigger:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .chevron {
      flex-shrink: 0;
      transition: transform var(--duration-normal) var(--ease-standard);
    }

    :host([open]) .chevron {
      transform: rotate(180deg);
    }

    .panel {
      padding: var(--space-md);

      color: var(--color-fg);
      background: var(--color-bg);

      border-top: var(--border-width) solid var(--color-border);
    }

    .panel[hidden] {
      display: none;
    }

    :host([disabled]) {
      opacity: 0.75;
    }
  </style>

  <button class="trigger" type="button">
    <span class="summary">
      <slot name="summary">More information</slot>
    </span>

    <span class="chevron" aria-hidden="true">⌄</span>
  </button>

  <div class="panel" role="region">
    <slot></slot>
  </div>
`;

let disclosureId = 0;

class EmberDisclosure extends HTMLElement {
  static get observedAttributes() {
    return ["open", "disabled"];
  }

  constructor() {
    super();

    // Create the Shadow DOM.
    this.attachShadow({ mode: "open" });

    // Add the template.
    this.shadowRoot.appendChild(
      disclosureTemplate.content.cloneNode(true)
    );

    // Cache the internal elements.
    this._button = this.shadowRoot.querySelector(".trigger");
    this._panel = this.shadowRoot.querySelector(".panel");

    // Give each instance unique accessibility IDs.
    disclosureId += 1;

    this._button.id = `ember-disclosure-trigger-${disclosureId}`;
    this._panel.id = `ember-disclosure-panel-${disclosureId}`;

    this._button.setAttribute("aria-controls", this._panel.id);
    this._panel.setAttribute("aria-labelledby", this._button.id);

    // Track whether the component has connected.
    this._hasConnected = false;

    // Bind event handlers so they can be removed later.
    this._handleClick = this._handleClick.bind(this);
    this._handleKeydown = this._handleKeydown.bind(this);
  }

  connectedCallback() {
    // Add event listeners.
    this._button.addEventListener("click", this._handleClick);
    this._button.addEventListener("keydown", this._handleKeydown);

    // Synchronize the initial attributes and internal state.
    this._updateState();

    this._hasConnected = true;
  }

  disconnectedCallback() {
    // Remove event listeners to prevent unwanted listeners.
    this._button.removeEventListener("click", this._handleClick);
    this._button.removeEventListener("keydown", this._handleKeydown);

    this._hasConnected = false;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    // Ignore changes that do not actually change the attribute.
    if (oldValue === newValue) {
      return;
    }

    // Update the internal component state.
    this._updateState();

    // Notify the page when the open state changes.
    if (
      name === "open" &&
      this._hasConnected
    ) {
      this.dispatchEvent(
        new CustomEvent("disclosure-change", {
          detail: {
            open: this.hasAttribute("open")
          },
          bubbles: true,
          composed: true
        })
      );
    }
  }

  _updateState() {
    const isOpen = this.hasAttribute("open");
    const isDisabled = this.hasAttribute("disabled");

    // Synchronize the button.
    this._button.disabled = isDisabled;
    this._button.setAttribute("aria-expanded", String(isOpen));

    // Synchronize the content panel.
    this._panel.hidden = !isOpen;
  }

  _handleClick() {
    // Do not allow interaction while disabled.
    if (this.hasAttribute("disabled")) {
      return;
    }

    // Toggle the open attribute.
    this.toggleAttribute("open");
  }

  _handleKeydown(event) {
    // Escape closes an expanded disclosure.
    if (
      event.key === "Escape" &&
      this.hasAttribute("open") &&
      !this.hasAttribute("disabled")
    ) {
      event.preventDefault();
      this.removeAttribute("open");
    }
  }
}

// Register the custom element.
if (!customElements.get("ember-disclosure")) {
  customElements.define("ember-disclosure", EmberDisclosure);
}
