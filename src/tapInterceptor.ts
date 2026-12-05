import { App, Platform, TFile, parseLinktext } from 'obsidian';

/** A tapped link that this plugin should handle instead of Obsidian. */
export interface CaughtLink {
	/** The link as written, e.g. `Target note#Second heading`. */
	linktext: string;
	/** Path of the note the link was tapped in, used to resolve it. */
	sourcePath: string;
	/** The note the link points to. */
	file: TFile;
	/** The part after the note name, e.g. `#Second heading`, or `''`. */
	subpath: string;
}

/**
 * Decides whether a tap should show a preview.
 *
 * Returns the link when every condition holds, or `null` to leave the tap
 * to Obsidian's normal behaviour:
 * - the app is in mobile mode
 * - the tap landed on an internal note link
 * - the link is in Reading view (not Live Preview or Source mode)
 * - the link points to a note that exists
 */
export function findPreviewableLink(
	app: App,
	target: EventTarget | null,
): CaughtLink | null {
	if (!Platform.isMobile) return null;
	if (!(target instanceof Element)) return null;

	const link = target.closest('a.internal-link');
	if (!link) return null;
	if (!link.closest('.markdown-reading-view')) return null;

	// Obsidian marks links to notes that don't exist yet; tapping those
	// should still offer to create the note, as it normally does.
	if (link.classList.contains('is-unresolved')) return null;

	const linktext = link.getAttribute('data-href') ?? link.getAttribute('href');
	if (!linktext) return null;

	const sourcePath = app.workspace.getActiveFile()?.path ?? '';
	const { path, subpath } = parseLinktext(linktext);
	// Double-check against the vault in case the unresolved marker is missing.
	const file = app.metadataCache.getFirstLinkpathDest(path, sourcePath);
	if (!file) return null;

	return { linktext, sourcePath, file, subpath };
}
