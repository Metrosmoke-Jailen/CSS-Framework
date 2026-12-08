
const sigilTemplate = document.createElement("template");

sigilTemplate.innerHTML = `
  <style>

    /* BASE COMPONENT */

    :host {
      display: block;
      min-width: 0;

      color: var(--color-fg);
      background: var(--color-surface);

      border: var(--border-width) solid var(--color-border);
      border-left: 4px solid var(--color-accent);
      border-radius: var(--radius-lg);

      padding: var(--space-lg);

      font-family: var(--font-family);

      box-shadow: var(--shadow-sm);

      transition:
        border-color var(--duration-normal) var(--ease-standard),
        box-shadow var(--duration-normal) var(--ease-standard);
    }

    .sigil-header {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .symbol {
      display: grid;
      flex-shrink: 0;

      width: 3rem;
      height: 3rem;

      place-items: center;

      color: var(--color-accent);
      background: var(--color-bg);

      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-md);

      font-size: var(--font-size-2xl);
    }

    .identity {
      flex: 1;
      min-width: 0;
    }

    .name {
      display: block;

      margin: 0;

      color: var(--color-fg);

      font-size: var(--font-size-lg);
      font-weight: 700;

      overflow-wrap: anywhere;
    }

    .tier {
      display: inline-block;

      margin-top: var(--space-xs);

      color: var(--color-fg-muted);

      font-family: var(--font-family-mono);
      font-size: var(--font-size-sm);

      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .description {
      margin-top: var(--space-md);
      padding-top: var(--space-md);

      border-top: var(--border-width) solid var(--color-border);

      color: var(--color-fg-muted);

      font-size: var(--font-size-sm);
      line-height: 1.6;
    }


    /* MORTAL VARIANT */

    :host([variant="mortal"]) {
      border-left-color: var(--neutral-500);
    }


    /* ASCENDING VARIANT */

    :host([variant="ascending"]) {
      border-left-color: var(--infinitus-celestial);
    }

    :host([variant="ascending"]) .symbol {
      color: var(--infinitus-celestial-deep);
    }


    /* INFINITUS VARIANT */

    :host([variant="infinitus"]) {
      border-color: var(--accent-500);

      background: var(--color-bg);

      box-shadow: var(--shadow-celestial);
    }

    :host([variant="infinitus"]) .symbol {
      color: var(--accent-600);
      border-color: var(--accent-500);
    }


    /* RESTRICTED VARIANT */

    :host([variant="restricted"]) {
      border-left-color: var(--color-warning);
    }

    :host([variant="restricted"]) .symbol {
      color: var(--color-warning);
    }


    /* ANOMALY VARIANT */

    :host([variant="anomaly"]) {
      border-left-color: var(--color-danger);
    }

    :host([variant="anomaly"]) .symbol {
      color: var(--color-danger);
      border-color: var(--color-danger);
    }


    /* EQUILIBRIS VARIANT */

    :host([variant="equilibris"]) {
      border-left-color: var(--infinitus-verdant);
    }

    :host([variant="equilibris"]) .symbol {
      color: var(--infinitus-verdant-deep);
    }


    /* COMPACT VARIANT */

    :host([compact]) {
      padding: var(--space-md);
    }

    :host([compact]) .description {
      margin-top: var(--space-sm);
      padding-top: var(--space-sm);
    }

  </style>


  <article class="sigil">

    <div class="sigil-header">

      <span class="symbol" aria-hidden="true">
        <slot name="symbol">✧</slot>
      </span>

      <div class="identity">

        <strong class="name"></strong>

        <span class="tier"></span>

      </div>

    </div>

    <div class="description">
      <slot>
        No additional information is available.
      </slot>
    </div>

  </article>
`;


/* ---------------------------------------------------------
   2. CUSTOM ELEMENT CLASS
   --------------------------------------------------------- */

class EmberSigil extends HTMLElement {

  static get observedAttributes() {
    return ["name", "tier"];
  }


  constructor() {
    super();

    // Create Shadow DOM
    this.attachShadow({ mode: "open" });

    // Insert component template
    this.shadowRoot.appendChild(
      sigilTemplate.content.cloneNode(true)
    );

    // Find internal elements
    this._name = this.shadowRoot.querySelector(".name");
    this._tier = this.shadowRoot.querySelector(".tier");
  }


  connectedCallback() {
    this._updateContent();
  }


  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;

    this._updateContent();
  }


  /* -------------------------------------------------------
     UPDATE COMPONENT CONTENT
     ------------------------------------------------------- */

  _updateContent() {

    this._name.textContent =
      this.getAttribute("name") || "Unnamed Existence";

    this._tier.textContent =
      this.getAttribute("tier") || "Unclassified";

  }

}


/* ---------------------------------------------------------
   3. REGISTER CUSTOM ELEMENT
   --------------------------------------------------------- */

if (!customElements.get("ember-sigil")) {
  customElements.define("ember-sigil", EmberSigil);
}
