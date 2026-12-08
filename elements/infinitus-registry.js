const registryTemplate = document.createElement("template");

registryTemplate.innerHTML = `
  <style>

    /* BASE COMPONENT */

    :host {
      display: block;
      min-width: 0;

      color: var(--color-fg);

      font-family: var(--font-family);
    }

    .registry {
      overflow: hidden;

      background: var(--color-surface);

      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-lg);

      box-shadow: var(--shadow-sm);
    }


    /* INTERACTIVE TRIGGER */

    .trigger {
      display: flex;

      width: 100%;

      align-items: center;
      gap: var(--space-md);

      padding: var(--space-lg);

      color: var(--color-fg);
      background: transparent;

      border: none;

      font-family: var(--font-family);
      font-size: var(--font-size-base);

      text-align: left;

      cursor: pointer;

      transition:
        background-color var(--duration-fast) var(--ease-standard),
        transform var(--duration-fast) var(--ease-standard);
    }


    /* HOVER STATE */

    .trigger:hover:not(:disabled) {
      background: var(--color-bg);
    }


    /* FOCUS-VISIBLE STATE */

    .trigger:focus-visible {
      position: relative;
      z-index: 1;

      outline: 3px solid var(--color-focus);
      outline-offset: -3px;
    }


    /* ACTIVE STATE */

    .trigger:active:not(:disabled) {
      transform: scale(0.99);
    }


    /* DISABLED STATE */

    .trigger:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }


    /* RECORD IDENTITY */

    .identity {
      display: grid;

      flex: 1;
      min-width: 0;

      gap: var(--space-xs);
    }

    .title {
      color: var(--color-fg);

      font-size: var(--font-size-lg);
      font-weight: 700;

      overflow-wrap: anywhere;
    }

    .classification {
      color: var(--color-fg-muted);

      font-family: var(--font-family-mono);
      font-size: var(--font-size-sm);

      letter-spacing: 0.04em;
      text-transform: uppercase;
    }


    /* RECORD STATUS */

    .status {
      display: inline-flex;

      flex-shrink: 0;

      padding: var(--space-xs) var(--space-sm);

      color: var(--color-fg-muted);

      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-full);

      font-size: var(--font-size-sm);
      font-weight: 700;
    }


    /* EXPANSION INDICATOR */

    .chevron {
      flex-shrink: 0;

      color: var(--color-accent);

      transition:
        transform var(--duration-normal) var(--ease-standard);
    }

    :host([open]) .chevron {
      transform: rotate(180deg);
    }


    /* EXPANDED CONTENT */

    .panel {
      padding: var(--space-lg);

      color: var(--color-fg-muted);

      border-top: var(--border-width) solid var(--color-border);

      font-size: var(--font-size-sm);
      line-height: 1.6;
    }

    .panel[hidden] {
      display: none;
    }


    /* RESTRICTED STATE */

    :host([restricted]) .status {
      color: var(--color-warning);
      border-color: var(--color-warning);
    }

    :host([restricted]) .trigger {
      background: var(--color-bg);
    }


    /* DISABLED HOST STATE */

    :host([disabled]) .registry {
      border-style: dashed;
    }

  </style>


  <section class="registry">

    <button
      class="trigger"
      type="button"
      aria-expanded="false"
    >

      <span class="identity">

        <span class="title">
          <slot name="title">
            Untitled Archive Record
          </slot>
        </span>

        <span class="classification">
          <slot name="classification">
            Classification unavailable
          </slot>
        </span>

      </span>

      <span class="status" aria-live="polite">
        ARCHIVE RECORD
      </span>

      <span class="chevron" aria-hidden="true">
        ⌄
      </span>

    </button>


    <div
      class="panel"
      role="region"
      hidden
    >

      <slot>
        No additional information is available.
      </slot>

    </div>

  </section>
`;


/* ---------------------------------------------------------
   2. CUSTOM ELEMENT CLASS
   --------------------------------------------------------- */

class EmberRegistry extends HTMLElement {


  // Attributes observed by the component

  static get observedAttributes() {
    return ["open", "disabled", "restricted"];
  }


  constructor() {
    super();

    // Create Shadow DOM
    this.attachShadow({ mode: "open" });

    // Insert component template
    this.shadowRoot.appendChild(
      registryTemplate.content.cloneNode(true)
    );

    // Find internal elements
    this._button = this.shadowRoot.querySelector(".trigger");
    this._panel = this.shadowRoot.querySelector(".panel");
    this._status = this.shadowRoot.querySelector(".status");

    // Track connection state
    this._hasConnected = false;

    // Bind event handlers
    this._handleClick = this._handleClick.bind(this);
    this._handleKeydown = this._handleKeydown.bind(this);

  }


  /* -------------------------------------------------------
     CONNECTED CALLBACK
     Add event listeners when component enters the document
     ------------------------------------------------------- */

  connectedCallback() {

    this._button.addEventListener(
      "click",
      this._handleClick
    );

    this._button.addEventListener(
      "keydown",
      this._handleKeydown
    );

    this._updateState();

    this._hasConnected = true;

  }


  /* -------------------------------------------------------
     DISCONNECTED CALLBACK
     Remove event listeners when component leaves document
     ------------------------------------------------------- */

  disconnectedCallback() {

    this._button.removeEventListener(
      "click",
      this._handleClick
    );

    this._button.removeEventListener(
      "keydown",
      this._handleKeydown
    );

    this._hasConnected = false;

  }


  /* -------------------------------------------------------
     ATTRIBUTE CHANGED CALLBACK
     React to changes in observed attributes
     ------------------------------------------------------- */

  attributeChangedCallback(name, oldValue, newValue) {

    if (oldValue === newValue) return;

    this._updateState();

    // Notify the page when open state changes
    if (name === "open" && this._hasConnected) {
      this._emitChange();
    }

  }


  /* -------------------------------------------------------
     UPDATE COMPONENT STATE
     ------------------------------------------------------- */

  _updateState() {

    const isOpen = this.hasAttribute("open");

    const isDisabled = this.hasAttribute("disabled");

    const isRestricted = this.hasAttribute("restricted");


    // Update button state
    this._button.disabled = isDisabled;

    this._button.setAttribute(
      "aria-expanded",
      String(isOpen)
    );


    // Show or hide record content
    this._panel.hidden = !isOpen;


    // Update status label
    this._status.textContent = isRestricted
      ? "RESTRICTED RECORD"
      : "ARCHIVE RECORD";

  }


  /* -------------------------------------------------------
     CLICK HANDLER
     Toggle the open attribute
     ------------------------------------------------------- */

  _handleClick() {

    if (this.hasAttribute("disabled")) return;

    this.toggleAttribute("open");

  }


  /* -------------------------------------------------------
     KEYBOARD HANDLER
     Escape closes the expanded record
     ------------------------------------------------------- */

  _handleKeydown(event) {

    if (
      event.key === "Escape" &&
      this.hasAttribute("open") &&
      !this.hasAttribute("disabled")
    ) {

      event.preventDefault();

      this.removeAttribute("open");

      this._button.focus();

    }

  }


  /* -------------------------------------------------------
     CUSTOM EVENT
     Notify the surrounding page of state changes
     ------------------------------------------------------- */

  _emitChange() {

    const titleSlot = this.shadowRoot.querySelector(
      'slot[name="title"]'
    );

    const title = titleSlot
      .assignedNodes({ flatten: true })
      .map(node => node.textContent)
      .join("")
      .trim() || "Untitled Archive Record";


    this.dispatchEvent(
      new CustomEvent("registry-change", {

        detail: {
          open: this.hasAttribute("open"),
          title: title
        },

        bubbles: true,
        composed: true

      })
    );

  }

}


/* ---------------------------------------------------------
   3. REGISTER CUSTOM ELEMENT
   --------------------------------------------------------- */

if (!customElements.get("ember-registry")) {
  customElements.define("ember-registry", EmberRegistry);
}
