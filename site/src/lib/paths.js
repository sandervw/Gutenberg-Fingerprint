// Page addresses: readable slugs for work and author pages.

/** Lowercase ASCII words joined by hyphens: "Brontë, Emily" -> "bronte-emily". */
export function slug(text) {
	const ascii = text.normalize('NFKD').replace(/\p{M}/gu, '');
	return ascii.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Gutenberg ID plus up to 60 title characters; Self works: ID. */
export function workSlug(work) {
	if (!/^\d+$/.test(work.work_id)) return work.work_id;
	const title = slug(work.title.split(/[:;\r\n]/)[0]).slice(0, 60).replace(/-$/, '');
	return title ? `${work.work_id}-${title}` : work.work_id;
}

/** Items by their page slug; a shared slug fails the build. */
export function indexBySlug(items, slugOf) {
	const index = new Map();
	for (const item of items) {
		const key = slugOf(item);
		if (index.has(key)) throw new Error(`Two pages share the slug "${key}"`);
		index.set(key, item);
	}
	return index;
}

/** The item behind a page slug; an unknown slug throws. */
export function pageFor(index, key) {
	if (!index.has(key)) throw new Error(`No page for the slug "${key}"`);
	return index.get(key);
}

/** Address of a work's page. */
export function workPath(work) {
	return `/works/${workSlug(work)}`;
}

/** Address of an author's page. */
export function authorPath(name) {
	return `/authors/${slug(name)}`;
}
