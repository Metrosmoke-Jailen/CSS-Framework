
const badgeTemplate = document.createElement("template");

badgeTemplate.innerHTML = `
  <style>
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);

      padding: var(--space-xs) var(--space-sm);

      color: var(--color-fg);
      background: var(--color-surface);

      border: var(--border-width) solid var(--color-border);
      border-radius: var(--radius-pill);

      font-family: var(--font-family);
      font-size: var(--font-size-sm);
      font-weight: 600;
      line-height: 1.4;

      white-space: nowrap;
      vertical-align: middle;

      transition:
        color var(--duration-fast) var(--ease-standard),
        background-color var(--duration-fast) var(--ease-standard),
        border-color var(--duration-fast) var(--ease-standard);
    }

    /* Accent variant */
    :host([variant="accent"]) {
      color: var(--color-on-accent);
      background: var(--color-accent);
      border-color: var(--color-accent);
    }

    /* Success variant */
    :host([variant="success"]) {
      color: var(--color-success);
      background: var(--color-surface);
      border-color: var(--color-success);
    }

    /* Information variant */
    :host([variant="info"]) {
      color: var(--color-info);
      background: var(--color-surface);
      border-color: var(--color-info);
    }

    /* Warning variant */
    :host([variant="warning"]) {
      color: var(--color-warning);
      background: var(--color-surface);
      border-color: var(--color-warning);
    }

    /* Danger variant */
    :host([variant="danger"]) {
      color: var(--color-on-danger);
      background: var(--color-danger);
      border-color: var(--color-danger);
    }

    /* Optional compact size */
    :host([size="small"]) {
      padding: var(--space-xs);
      font-size: var(--font-size-sm);
    }
  </style>

  <slot>Status</slot>
`;

class EmberBadge extends HTMLElement {
  constructor() {
    super();

    // Create the Shadow DOM.
    this.attachShadow({ mode: "open" });

    // Add the reusable template to the Shadow DOM.
    this.shadowRoot.appendChild(
      badgeTemplate.content.cloneNode(true)
    );
  }
}

// Register the custom HTML element.
if (!customElements.get("ember-badge")) {
  customElements.define("ember-badge", EmberBadge);
}
