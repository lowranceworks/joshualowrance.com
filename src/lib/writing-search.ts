// Search and filtering for /writing. Pure functions, no DOM: the page script
// wires them to the controls and the URL.
import Fuse from "fuse.js/basic"; // fuzzy search only; no extended or logical queries
import { normalizeTag } from "./tags";

export type IndexEntry = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  categoryLabel: string;
  headings: string[];
};

export type FilterState = { q: string; category: string; tags: string[] };

export const emptyState: FilterState = { q: "", category: "all", tags: [] };

// Title matters most, then tags, then the description.
const keys = [
  { name: "title", weight: 3 },
  { name: "tags", weight: 2 },
  { name: "description", weight: 1.5 },
  { name: "categoryLabel", weight: 0.75 },
  { name: "headings", weight: 0.75 },
];

// How many typos a word may contain scales with its length: 5 to 7 letters
// allow one mistake, longer words two. Words of four letters or fewer skip
// fuzzy matching and must start a word ("argo" finds "Argo CD", not "cargo").
const shortWord = 4;
const thresholdFor = (length: number) => (length <= 7 ? 0.2 : 0.3);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Score a short word by the most important field that has a word starting
// with it, on roughly the same scale as Fuse scores (0 is best).
const prefixScore = (entry: IndexEntry, word: string) => {
  const re = new RegExp(`(^|[^\\p{L}\\p{N}])${escape(word)}`, "iu");
  const fields: [string[], number][] = [
    [[entry.title], 0.001],
    [entry.tags, 0.05],
    [[entry.description], 0.1],
    [[entry.categoryLabel, ...entry.headings], 0.15],
  ];
  for (const [values, score] of fields) if (values.some((v) => re.test(v))) return score;
  return undefined;
};

export const tokenize = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);

export function createFilter(entries: IndexEntry[]) {
  const order = entries.map((e) => e.id); // entries arrive newest first
  const byId = new Map(entries.map((e) => [e.id, e]));
  const engines = new Map<number, Fuse<IndexEntry>>();
  const engine = (threshold: number) => {
    let fuse = engines.get(threshold);
    if (!fuse) {
      fuse = new Fuse(entries, { keys, threshold, ignoreLocation: true, includeScore: true });
      engines.set(threshold, fuse);
    }
    return fuse;
  };

  // Every word must match somewhere in the entry (in any field). Returns ids
  // ranked by the average score across words, best first.
  const search = (q: string) => {
    const words = tokenize(q);
    let scores: Map<string, number> | undefined;
    for (const word of words) {
      const hits =
        word.length <= shortWord
          ? new Map(entries.flatMap((e) => {
              const score = prefixScore(e, word);
              return score === undefined ? [] : [[e.id, score] as const];
            }))
          : new Map(engine(thresholdFor(word.length)).search(word).map((r) => [r.item.id, r.score ?? 0]));
      if (!scores) {
        scores = hits;
        continue;
      }
      for (const [id, score] of scores) {
        const hit = hits.get(id);
        if (hit === undefined) scores.delete(id);
        else scores.set(id, score + hit);
      }
    }
    if (!scores) return [];
    return [...scores.entries()].sort((a, b) => a[1] - b[1] || order.indexOf(a[0]) - order.indexOf(b[0])).map(([id]) => id);
  };

  // Ids matching the state: ranked by relevance when there is a query,
  // newest first otherwise. Tags use AND matching.
  return (state: FilterState) => {
    const candidates = state.q.trim() ? search(state.q) : order;
    return candidates.filter((id) => {
      const e = byId.get(id)!;
      if (state.category !== "all" && e.category !== state.category) return false;
      return state.tags.every((t) => e.tags.includes(t));
    });
  };
}

// URL query parameters <-> filter state. Unknown categories and tags are
// dropped so a stale link degrades to a broader view instead of no results.
export function parseState(search: string, categories: string[], tags: string[]): FilterState {
  const params = new URLSearchParams(search);
  const category = params.get("category") ?? "all";
  const selected = (params.get("tags") ?? "").split(",").map(normalizeTag).filter((t) => tags.includes(t));
  return {
    q: params.get("q") ?? "",
    category: categories.includes(category) ? category : "all",
    tags: [...new Set(selected)].sort(),
  };
}

export function serializeState(state: FilterState) {
  const parts: string[] = [];
  if (state.q.trim()) parts.push(`q=${encodeURIComponent(state.q.trim())}`);
  if (state.category !== "all") parts.push(`category=${encodeURIComponent(state.category)}`);
  if (state.tags.length) parts.push(`tags=${[...state.tags].sort().map(encodeURIComponent).join(",")}`);
  return parts.length ? `?${parts.join("&")}` : "";
}

export const isFiltered = (state: FilterState) => Boolean(state.q.trim() || state.category !== "all" || state.tags.length);
