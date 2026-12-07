
const template = document.createElement('template');

template.innerHTML = `
    <style>

        
:host {
    display: block;
    margin-block: 1.5rem;

    color: var(--color-fg);
}

.card {
    position: relative;
    isolation: isolate;
    overflow: hidden;

    background:
        radial-gradient(
            circle at 100% 0%,
            color-mix(in oklch, var(--color-accent) 17%, transparent),
            transparent 48%
        ),
        var(--fw-card-bg, var(--color-surface));

    border: 1px solid var(--fw-card-border, var(--color-border));
    border-radius: var(--fw-card-radius, 1.25rem);

    box-shadow: var(--shadow-card);

    transition:
        transform var(--duration-base) var(--ease-out),
        border-color var(--duration-base) var(--ease-out),
        box-shadow var(--duration-base) var(--ease-out);
}

/* Accent line */

.card::before {
    content: "";

    position: absolute;
    inset: 0 0 auto;

    height: 3px;

    background: linear-gradient(
        90deg,
        var(--color-accent),
        oklch(75% 0.14 205),
        transparent
    );

    opacity: 0.9;
}

/* Hover effect */

.card:hover {
    transform: translateY(-4px);

    border-color: var(--color-accent);

    box-shadow:
        var(--shadow-card),
        0 12px 30px color-mix(
            in oklch,
            var(--color-accent) 12%,
            transparent
        );
}

/* Header */

header {
    position: relative;

    padding: var(--fw-card-padding, 1.5rem);

    border-bottom: 1px solid var(--color-border);
}

header::before {
    content: "✦  EMBER COMPONENT";

    display: block;
    margin-bottom: 0.85rem;

    color: var(--color-accent);

    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 0.18em;
}

/* Slotted heading */

::slotted(h3) {
    margin: 0;

    font-size: 1.3rem;
    font-weight: 750;
    letter-spacing: -0.035em;
}

/* Body */

.body {
    padding: var(--fw-card-padding, 1.5rem);

    color: var(--color-fg-muted);

    line-height: 1.75;
}

::slotted(p) {
    margin: 0;
}

/* Footer */

footer {
    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 1rem 1.5rem;

    border-top: 1px solid var(--color-border);

    background: color-mix(
        in oklch,
        var(--color-surface) 75%,
        var(--color-accent-soft)
    );

    color: var(--color-fg-muted);

    font-size: 0.8rem;
    font-weight: 650;
}

/* Elevated Variant */

:host([variant="elevated"]) .card {
    border-color: color-mix(
        in oklch,
        var(--color-accent) 45%,
        var(--color-border)
    );

    box-shadow:
        var(--shadow-md),
        0 0 25px color-mix(
            in oklch,
            var(--color-accent) 12%,
            transparent
        );
}

:host([variant="elevated"]) .card::before {
    height: 4px;
}

/* Keyboard accessibility */

:host(:focus-visible) .card {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
}

    </style>

    <div class="card" part="container">

        <header>
            <slot name="header"></slot>
        </header>

        <div class="body">
            <slot></slot>
        </div>

        <footer part="footer">
            <slot name="footer"></slot>
        </footer>

    </div>
`;

class FwCard extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({
            mode: 'open'
        });

        this.shadowRoot.append(
            template.content.cloneNode(true)
        );

    }

}

customElements.define('fw-card', FwCard);
