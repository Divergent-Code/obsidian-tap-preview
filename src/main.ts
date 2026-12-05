import { Plugin } from 'obsidian';

/**
 * Tap Preview: on mobile, a tap on a note link in Reading view shows the
 * linked note in a popup instead of opening it.
 *
 * Phase 1 is an empty shell, so the build and the test vault can be checked
 * before any behaviour is added.
 */
export default class TapPreviewPlugin extends Plugin {
	onload() {
		// Behaviour is added in Phase 2.
	}
}
