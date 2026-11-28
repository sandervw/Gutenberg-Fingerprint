// Work page data: the .sql files beside this file, keyed by work_id.
import { rows, rowsFor } from '$lib/server/data.js';
import { indexBySlug, workSlug } from '$lib/paths.js';

const queries = ['deviation', 'signature', 'sentence_types', 'punctuation', 'function_words'];
const works = indexBySlug(rows('works/[work]/work'), workSlug);

/** One page per work. */
export function entries() {
	return [...works.keys()].map((work) => ({ work }));
}

/** This work's row and its chart rows. */
export function load({ params }) {
	const work = works.get(params.work);
	const charts = queries.map((query) => [query, rowsFor(`works/[work]/${query}`, 'work_id', work.work_id)]);
	return { work, metric_definitions: rows('metric_definitions'), ...Object.fromEntries(charts) };
}
