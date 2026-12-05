import { Notice, Plugin } from 'obsidian';
import { PreviewModal } from './PreviewModal';
import {
	DEFAULT_SETTINGS,
	TapPreviewSettingTab,
	type TapPreviewSettings,
} from './settings';
import { findPreviewableLink } from './tapInterceptor';

/**
 * Tap Preview: on mobile, a tap on a note link in Reading view shows the
 * linked note in a popup instead of opening it.
 */
export default class TapPreviewPlugin extends Plugin {
	settings!: TapPreviewSettings;

	async onload() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<TapPreviewSettings>,
		);

		this.addSettingTab(new TapPreviewSettingTab(this.app, this));
		this.addCommand({
			id: 'toggle-previews',
			name: 'Turn link previews on or off',
			callback: async () => {
				await this.setEnabled(!this.settings.enabled);
				new Notice(
					this.settings.enabled
						? 'Link previews are on.'
						: 'Link previews are off.',
				);
			},
		});

		// Listen in the capture phase, which runs before the page's own
		// handlers, so the tap can be stopped before Obsidian opens the link.
		this.registerDomEvent(
			activeDocument,
			'click',
			(evt) => this.handleClick(evt),
			{ capture: true },
		);
	}

	/** Turns previews on or off and saves the choice. */
	async setEnabled(enabled: boolean) {
		this.settings.enabled = enabled;
		await this.saveData(this.settings);
	}

	private handleClick(evt: MouseEvent) {
		if (!this.settings.enabled) return;

		const caught = findPreviewableLink(this.app, evt.target);
		if (!caught) return;

		evt.preventDefault();
		evt.stopImmediatePropagation();
		new PreviewModal(this.app, caught).open();
	}
}
