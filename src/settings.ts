import { App, PluginSettingTab, Setting } from 'obsidian';
import type TapPreviewPlugin from './main';

export interface TapPreviewSettings {
	/** When false, taps on links behave exactly as they do without the plugin. */
	enabled: boolean;
}

export const DEFAULT_SETTINGS: TapPreviewSettings = {
	enabled: true,
};

export class TapPreviewSettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private readonly plugin: TapPreviewPlugin,
	) {
		super(app, plugin);
	}

	display() {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('Preview note links on tap')
			.setDesc(
				'On mobile, tapping a note link in reading view shows a preview instead of opening the note.',
			)
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.enabled)
					.onChange(async (value) => {
						await this.plugin.setEnabled(value);
					}),
			);
	}
}
