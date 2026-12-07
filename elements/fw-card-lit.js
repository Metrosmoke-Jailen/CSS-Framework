
import { LitElement, html, css }
    from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';

class FwCardLit extends LitElement {

    static properties = {
        variant: { type: String, reflect: true },
    };

    static styles = css`

        :host {
            display: block;
            margin-block: var(--space-lg);
        }

        /* Main Card */

        .card {
            position: relative;
            overflow: hidden;

            background: var(--fw-card-bg, var(--color-surface));
            border: 1px solid var(--fw-card-border, var(--color-border));
            border-radius: var(--fw-card-radius, 1.25rem);

            box-shadow: var(--shadow-card);

            transition:
                transform var(--duration-base) var(--ease-out),
                box-shadow var(--duration-base) var(--ease-out),
                border-color var(--duration-base) var(--ease-out);
        }

        /* Decorative Gradient Accent */

        .card::before {
            content: "";

            position: absolute;
            inset: 0 0 auto;

            height: 5px;

            background: linear-gradient(
                90deg,
                var(--color-accent),
                oklch(75% 0.13 300),
                oklch(80% 0.12 190)
            );
        }

        /* Header */

        header {
            padding: var(--fw-card-padding, var(--space-lg));

            background: var(--color-accent-soft);

            border-bottom: 1px solid var(--color-border);
        }

        header ::slotted(h3) {
            margin: 0;

            color: var(--color-fg);

            font-size: 1.25rem;
            font-weight: 750;
            letter-spacing: -0.035em;
        }

        /* Body */

        .body {
            padding: var(--fw-card-padding, var(--space-lg));

            color: var(--color-fg);

            line-height: 1.7;
        }

        .body ::slotted(p) {
            margin: 0;
        }

        /* Footer */

        footer {
            display: flex;
            align-items: center;

            padding: var(--fw-card-padding, var(--space-lg));

            border-top: 1px solid var(--color-border);

            background: var(--color-bg);

            color: var(--color-fg-muted);

            font-size: 0.875rem;
            font-weight: 650;
        }

        /* Hover Interaction */

        @media (hover: hover) {
            .card:hover {
                transform: translateY(-4px);

                box-shadow: var(--shadow-md);
                border-color: var(--color-accent);
            }
        }

        /* Elevated Variant */

        :host([variant="elevated"]) .card {
            border-color: var(--color-accent);

            box-shadow: var(--shadow-md);
        }

        :host([variant="elevated"]) .card::before {
            height: 7px;

            background: linear-gradient(
                90deg,
                var(--color-accent),
                oklch(70% 0.17 310),
                oklch(75% 0.16 190),
                var(--color-accent)
            );
        }

        :host([variant="elevated"]) header {
            background: var(--color-accent-soft);
        }

        :host([variant="elevated"]) .card:hover {
            transform: translateY(-6px);

            box-shadow: var(--shadow-md);
        }

    `;

    constructor() {
        super();

        this.variant = 'standard';
    }

    render() {
        return html`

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
    }

}

customElements.define('fw-card-lit', FwCardLit);
