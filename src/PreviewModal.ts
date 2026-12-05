import {
	App,
	ButtonComponent,
	Component,
	MarkdownRenderer,
	Modal,
	resolveSubpath,
} from 'obsidian';
import type { CaughtLink } from './tapInterceptor';

/**
 * A read-only popup showing the note a tapped link points to, with buttons
 * to open it for real. Closing works the usual Modal ways: the Close
 * button, tapping outside the popup, or the back gesture.
 */
export class PreviewModal extends Modal {
	/** Owns everything the rendered note registers, so closing cleans it up. */
	private readonly renderOwner = new Component();

	constructor(
		app: App,
		private readonly link: CaughtLink,
	) {
		super(app);
	}

	async onOpen() {
		const { file } = this.link;
		this.modalEl.addClass('tap-preview-modal');
		this.setTitle(file.basename);

		const body = this.contentEl.createDiv({
			cls: 'tap-preview-body markdown-rendered',
		});
		this.addButtons(this.contentEl.createDiv({ cls: 'modal-button-container' }));

		this.renderOwner.load();
		const markdown = await this.app.vault.cachedRead(file);
		await MarkdownRenderer.render(
			this.app,
			markdown,
			body,
			file.path,
			this.renderOwner,
		);

		this.renderOwner.registerDomEvent(body, 'click', (evt) =>
			this.handleLinkInPreview(evt),
		);
		this.scrollToSubpath(body);
	}

	onClose() {
		this.renderOwner.unload();
		this.contentEl.empty();
	}

	private addButtons(container: HTMLElement) {
		const { linktext, sourcePath } = this.link;

		new ButtonComponent(container)
			.setButtonText('Open note')
			.setCta()
			.onClick(() => {
				this.close();
				void this.app.workspace.openLinkText(linktext, sourcePath, false);
			});
		new ButtonComponent(container)
			.setButtonText('Open in new tab')
			.onClick(() => {
				this.close();
				void this.app.workspace.openLinkText(linktext, sourcePath, 'tab');
			});
		new ButtonComponent(container)
			.setButtonText('Close')
			.onClick(() => this.close());
	}

	/**
	 * A tap on a note link inside the popup closes it and opens that note
	 * normally. Other links (web links) keep their usual behaviour.
	 */
	private handleLinkInPreview(evt: MouseEvent) {
		if (!(evt.target instanceof Element)) return;
		const link = evt.target.closest('a.internal-link');
		if (!link) return;
		const linktext = link.getAttribute('data-href') ?? link.getAttribute('href');
		if (!linktext) return;

		evt.preventDefault();
		evt.stopPropagation();
		this.close();
		void this.app.workspace.openLinkText(linktext, this.link.file.path, false);
	}

	/**
	 * For a `#heading` link, scrolls the popup to that heading. Anything else,
	 * or a heading that can't be found, leaves the popup at the top.
	 */
	private scrollToSubpath(body: HTMLElement) {
		const { file, subpath } = this.link;
		if (!subpath) return;

		const cache = this.app.metadataCache.getFileCache(file);
		const result = cache ? resolveSubpath(cache, subpath) : null;
		if (result?.type !== 'heading') return;

		const wanted = result.current.heading.trim();
		const headings = body.querySelectorAll('h1, h2, h3, h4, h5, h6');
		for (const el of Array.from(headings)) {
			const text = el.getAttribute('data-heading') ?? el.textContent ?? '';
			if (text.trim() === wanted) {
				el.scrollIntoView({ block: 'start' });
				return;
			}
		}
	}
}
