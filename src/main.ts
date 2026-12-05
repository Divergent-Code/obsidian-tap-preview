import { Notice, Plugin } from 'obsidian';
import { findPreviewableLink } from './tapInterceptor';

/**
 * Tap Preview: on mobile, a tap on a note link in Reading view shows the
 * linked note in a popup instead of opening it.
 */
export default class TapPreviewPlugin extends Plugin {
	onload() {
		// Listen in the capture phase, which runs before the page's own
		// handlers, so the tap can be stopped before Obsidian opens the link.
		this.registerDomEvent(
			activeDocument,
			'click',
			(evt) => this.handleClick(evt),
			{ capture: true },
		);
	}

	private handleClick(evt: MouseEvent) {
		const caught = findPreviewableLink(this.app, evt.target);
		if (!caught) return;

		evt.preventDefault();
		evt.stopImmediatePropagation();

		// Phase 2 spike: this message stands in for the popup added in Phase 3.
		new Notice(`Tap Preview caught: ${caught.linktext}`);
	}
}
