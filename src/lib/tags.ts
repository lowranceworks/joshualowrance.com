// Tags are compared and displayed in one form: trimmed, lowercase, single
// spaces, no commas (commas separate tags in the /writing?tags= URL).
export const normalizeTag = (tag: string) => tag.replace(/,/g, " ").trim().replace(/\s+/g, " ").toLowerCase();

export const normalizeTags = (tags: string[]) => [...new Set(tags.map(normalizeTag).filter(Boolean))];
