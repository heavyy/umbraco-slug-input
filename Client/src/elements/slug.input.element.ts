import { UmbChangeEvent } from '@umbraco-cms/backoffice/event';
import { css, customElement, html, LitElement, property } from '@umbraco-cms/backoffice/external/lit';
import type { UmbPropertyEditorUiElement } from '@umbraco-cms/backoffice/property-editor';
import { UmbTextStyles } from '@umbraco-cms/backoffice/style';
import slug from 'slug';

slug.charmap['å'] = 'aa'
slug.charmap['Å'] = 'aa'
slug.charmap['æ'] = 'ae'
slug.charmap['Æ'] = 'ae'
slug.charmap['ø'] = 'oe'
slug.charmap['Ø'] = 'oe'

@customElement('wah-slug-property-editor-ui')
export default class WahSlugPropertyEditorUIElement extends LitElement implements UmbPropertyEditorUiElement {
    @property({ type: Object, attribute: false })
    public value = { value: '', slug: '' };

    #onInput(e: InputEvent) {
        this.value = {
            value: (e.target as HTMLInputElement).value,
            slug: slug((e.target as HTMLInputElement).value || '', { lower: true })
        };

        this.dispatchEvent(new UmbChangeEvent());
    }

    override render() {
		return html`
            <uui-input .value=${this.value?.value ?? ''} type="text" @input=${this.#onInput}></uui-input>
            <pre>#${this.value?.slug || ''}</pre>
        `;
	}

    static override readonly styles = [
		UmbTextStyles,
		css`
			uui-input {
				width: 100%;
			}
            pre {
                white-space: pre-wrap;
                word-wrap: break-word;
                opacity: 0.5;
                padding: 0.5rem 1.2rem;
                background: #cccccc6d;
                border-radius: 12px;
            }
		`,
	];
}

declare global {
    interface HTMLElementTagNameMap {
        'wah-slug-property-editor-ui': WahSlugPropertyEditorUIElement;
    }
}