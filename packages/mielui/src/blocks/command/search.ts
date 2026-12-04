import Fuse from 'fuse.js/basic';

export const DEFAULT_COMMAND_SEARCH_THRESHOLD = 0.2;

type SearchableCommand = {
    id: string;
    name: string;
};

export type CommandMatch<T extends SearchableCommand> = {
    item: T;
    score: number;
};

const NAME_MATCH_SCORE = 2;

export function searchCommandItems<T extends SearchableCommand>(
    items: T[],
    query: string,
    threshold = DEFAULT_COMMAND_SEARCH_THRESHOLD
) {
    return rankCommandItems(items, query, threshold).map((match) => match.item);
}

/** Maps each ranked match's item id to its score, in rank order. */
export function scoreCommandMatches<T extends SearchableCommand>(matches: CommandMatch<T>[]) {
    const scores = new Map<string, number>();
    for (const match of matches) {
        scores.set(match.item.id, match.score);
    }

    return scores;
}

/**
 * Ranks the matching items, best first. A Fuse match scores `1 - fuseScore`, and a word-prefix
 * or acronym match scores above every Fuse-only match. Items that do not match are left out.
 */
export function rankCommandItems<T extends SearchableCommand>(
    items: T[],
    query: string,
    threshold: number
): CommandMatch<T>[] {
    const q = query.toLowerCase().trim();
    if (!q) {
        return items.map((item) => {
            return {
                item,
                score: 1
            };
        });
    }

    const fuseMatches = new Fuse(Array.from(items), {
        keys: ['name'],
        threshold,
        ignoreLocation: true,
        minMatchCharLength: 1,
        includeScore: true
    })
        .search(q)
        .map((result) => {
            return {
                item: result.item,
                score: fuseMatchScore(result.score)
            };
        });
    if (threshold < DEFAULT_COMMAND_SEARCH_THRESHOLD) {
        return fuseMatches;
    }

    const nameMatches = items.filter((item) => matchesName(item.name, q));
    if (nameMatches.length === 0) {
        return fuseMatches;
    }

    const nameMatchIds = new Set(nameMatches.map((item) => item.id));
    const ranked = fuseMatches
        .filter((match) => nameMatchIds.has(match.item.id))
        .map((match) => {
            return {
                item: match.item,
                score: NAME_MATCH_SCORE + match.score
            };
        });
    const rankedIds = new Set(ranked.map((match) => match.item.id));

    for (const item of nameMatches) {
        if (!rankedIds.has(item.id)) {
            ranked.push({
                item,
                score: NAME_MATCH_SCORE
            });
        }
    }
    for (const match of fuseMatches) {
        if (!nameMatchIds.has(match.item.id)) {
            ranked.push(match);
        }
    }

    return ranked;
}

function fuseMatchScore(fuseScore = 1) {
    return Math.max(1 - fuseScore, Number.EPSILON);
}

function matchesName(name: string, query: string) {
    const rawWords = name
        .toLowerCase()
        .split(/[\s-]+/)
        .filter(Boolean);
    const words = [...new Set(rawWords)];
    const terms = query.split(/[\s-]+/).filter(Boolean);
    if (terms.length === 0) {
        return false;
    }
    const compactQuery = terms.join('');

    let nextWord = 0;
    for (const term of terms) {
        const matchIndex = findWordMatch(words, term, nextWord);
        if (matchIndex === -1) {
            return matchesAcronym(words, compactQuery);
        }
        nextWord = matchIndex + 1;
    }

    return true;
}

function findWordMatch(words: string[], query: string, startIndex: number) {
    for (let index = startIndex; index < words.length; index++) {
        if (matchesWord(words[index], query)) {
            return index;
        }
    }

    return -1;
}

function matchesWord(word: string, query: string) {
    if (word.startsWith(query)) {
        return true;
    }
    if (query.length < 3) {
        return false;
    }

    let queryIndex = 0;
    for (const character of word) {
        if (character === query[queryIndex]) {
            queryIndex++;
        }
    }

    return queryIndex === query.length;
}

function matchesAcronym(words: string[], query: string) {
    for (let index = 0; index < words.length - 1; index++) {
        if (words[index][0] !== query[0]) {
            continue;
        }
        if (findWordMatch(words, query.slice(1), index + 1) !== -1) {
            return true;
        }
    }

    return false;
}
