// Author page data: the .sql files beside this file, keyed by author.
import { rows, rowsFor } from '$lib/server/data.js';
import { indexBySlug, pageFor, slug } from '$lib/paths.js';

const queries = ['distinctive', 'sentence_types', 'punctuation', 'function_words', 'works'];
const authors = indexBySlug(rows('authors/[author]/summary').map((summary) => summary.author), slug);

/** One page per author. */
export function entries() {
	return [...authors.keys()].map((author) => ({ author }));
}

/** This author's totals, chart rows, and works. */
export function load({ params }) {
	const author = pageFor(authors, params.author);
	const parts = queries.map((query) => [query, rowsFor(`authors/[author]/${query}`, 'author', author)]);
	return {
		author,
		summary: rowsFor('authors/[author]/summary', 'author', author)[0],
		metric_definitions: rows('metric_definitions'),
		...Object.fromEntries(parts)
	};
}
