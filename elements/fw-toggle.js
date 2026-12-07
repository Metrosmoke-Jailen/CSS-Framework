
const template = document.createElement('template');

template.innerHTML = `
    <style>

        
:host {
    display: inline-block;
}

button {
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm);

    padding: var(--space-xs);

    font: inherit;
    color: inherit;

    background: none;
    border: 0;
    border-radius: var(--radius-md);

    cursor: pointer;
}

button:hover {
    background: var(--color-bg-muted);
}

button:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
}

/* SWITCH TRACK */

.track {
    box-sizing: border-box;

    display: flex;
    align-items: center;

    width: 2.75rem;
    height: 1.5rem;

    padding: 0.25rem;

    border-radius: var(--radius-full);

    background: var(--color-fg-muted);

    transition:
        background-color 250ms ease,
        box-shadow 250ms ease;
}

/* SWITCH THUMB */

.thumb {
    display: block;

    width: 1rem;
    height: 1rem;

    flex-shrink: 0;

    border-radius: 50%;

    background: white;

    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);

    transform: translateX(0) scale(1);

    transition:
        transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1),
        box-shadow 250ms ease;
}

/* CHECKED STATE */

:host([checked]) .track {
    background: var(--color-accent);

    box-shadow: 0 0 8px color-mix(
        in srgb,
        var(--color-accent) 30%,
        transparent
    );
}

:host([checked]) .thumb {
    transform: translateX(1.25rem) scale(1.05);

    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.25);
}

/* HOVER EFFECT */

button:hover .thumb {
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

/* DISABLED STATE */

:host([disabled]) button {
    opacity: 0.5;
    cursor: not-allowed;
}

:host([disabled]) button:hover {
    background: none;
}

/* REDUCED MOTION */

@media (prefers-reduced-motion: reduce) {
    .track,
    .thumb {
        transition: none;
    }
}
    
    </style>

    <button
        type="button"
        role="switch"
        aria-checked="false">

        <span class="track">
            <span class="thumb"></span>
        </span>

        <slot></slot>

    </button>
`;

class FwToggle extends HTMLElement {

    static observedAttributes = [
        'checked',
        'disabled'
    ];

    constructor() {
        super();

        this.attachShadow({
            mode: 'open'
        });

        this.shadowRoot.append(
            template.content.cloneNode(true)
        );

        this.button = this.shadowRoot.querySelector('button');

        this.handleClick = this.handleClick.bind(this);
    }

    connectedCallback() {
        this.button.addEventListener(
            'click',
            this.handleClick
        );
    }

    disconnectedCallback() {
        this.button.removeEventListener(
            'click',
            this.handleClick
        );
    }

    attributeChangedCallback(name) {

        if (name === 'checked') {

            this.button.setAttribute(
                'aria-checked',
                String(this.hasAttribute('checked'))
            );

        }

        if (name === 'disabled') {

            this.button.disabled =
                this.hasAttribute('disabled');

        }

    }

    handleClick() {

        this.toggleAttribute('checked');

        this.dispatchEvent(new CustomEvent('fw-change', {

            bubbles: true,

            detail: {
                checked: this.hasAttribute('checked')
            }

        }));

    }

}

customElements.define('fw-toggle', FwToggle);
