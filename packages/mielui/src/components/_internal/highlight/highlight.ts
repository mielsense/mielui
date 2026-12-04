import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import shell from 'highlight.js/lib/languages/shell';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import { extraLanguagesReady, loadExtraLanguages } from './lazy-languages.svelte';
import { svelte } from './svelte';

let registered = false;

/**
 * The web set registers up front. Every other language loads on first use in the browser, so
 * pages that only show web code never download the rest.
 */
function ensureRegistered() {
    if (registered) {
        return;
    }
    registered = true;
    hljs.registerLanguage('javascript', javascript);
    hljs.registerLanguage('typescript', typescript);
    hljs.registerLanguage('bash', bash);
    hljs.registerLanguage('shell', shell);
    hljs.registerLanguage('json', json);
    hljs.registerLanguage('css', css);
    hljs.registerLanguage('xml', xml);
    hljs.registerLanguage('svelte', svelte);
}

if (typeof window === 'undefined') {
    loadExtraLanguages(hljs);
}

const EXTRA_LANGUAGES = new Set([
    'python',
    'java',
    'go',
    'csharp',
    'c',
    'cpp',
    'rust',
    'ruby',
    'php',
    'yaml',
    'scss',
    'less',
    'sql',
    'markdown',
    'diff',
    'dockerfile',
    'graphql',
    'http',
    'ini',
    'kotlin',
    'lua',
    'makefile',
    'perl',
    'powershell',
    'protobuf',
    'r',
    'scala',
    'swift',
    'dart',
    'elixir',
    'haskell'
]);

/**
 * Friendly aliases mapped onto the canonical names registered above.
 *
 * Vue has no dedicated grammar in this bundle. TypeScript (with JSX) colours
 * its import lines and component markup well, which covers the snippets
 * these docs show.
 */
const ALIASES: Record<string, string> = {
    js: 'javascript',
    jsx: 'javascript',
    mjs: 'javascript',
    cjs: 'javascript',
    ts: 'typescript',
    tsx: 'typescript',
    vue: 'typescript',
    py: 'python',
    rb: 'ruby',
    'c#': 'csharp',
    cs: 'csharp',
    'c++': 'cpp',
    golang: 'go',
    rs: 'rust',
    sh: 'bash',
    shell: 'bash',
    zsh: 'bash',
    console: 'shell',
    yml: 'yaml',
    html: 'xml',
    svg: 'xml',
    md: 'markdown',
    patch: 'diff',
    ex: 'elixir',
    exs: 'elixir',
    hs: 'haskell',
    gql: 'graphql',
    kt: 'kotlin',
    kts: 'kotlin',
    pl: 'perl',
    ps1: 'powershell',
    proto: 'protobuf',
    toml: 'ini'
};

function escapeHtml(input: string): string {
    return input.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const PM_RUNNERS = new Set(['pnpm', 'npm', 'npx', 'yarn', 'bun', 'bunx']);
const PM_SUBCOMMANDS = new Set([
    'add',
    'i',
    'install',
    'dlx',
    'x',
    'exec',
    'create',
    'init',
    'run',
    'remove',
    'rm',
    'uninstall'
]);

/**
 * Minimal highlighter for single-line package-manager commands (`pnpm dlx …`,
 * `pnpm add …`, …). Highlight.js's bash grammar emits no tokens for these
 * plain one-liners, leaving InstallCommand tabs monochrome, so this wraps the
 * runner, subcommand, flags, and package args in the same `hljs-*` classes
 * the code-block surface already themes. Only runs when `code` starts with a
 * known runner; anything else stays escaped plain text.
 */
function highlightPmCommand(code: string): string {
    if (!/^\s*(pnpm|npm|npx|yarn|bun|bunx)\b/.test(code)) {
        return escapeHtml(code);
    }
    let seen = 0;
    let prev = '';
    let out = '';
    for (const part of code.split(/(\s+)/)) {
        if (part === '' || /^\s+$/.test(part)) {
            out += escapeHtml(part);
            continue;
        }
        let cls: string | null = null;
        if (seen === 0 && PM_RUNNERS.has(part)) {
            cls = 'built_in';
        } else if (PM_SUBCOMMANDS.has(part)) {
            cls = 'keyword';
        } else if (/^--?[\w-]+($|=)/.test(part)) {
            cls = 'attr';
        } else if (
            PM_SUBCOMMANDS.has(prev) ||
            part.startsWith('@') ||
            part.includes('/') ||
            /\.(js|ts|tsx|jsx|mjs|cjs|json|svelte)$/.test(part)
        ) {
            cls = 'string';
        }
        out += cls ? `<span class="hljs-${cls}">${escapeHtml(part)}</span>` : escapeHtml(part);
        prev = part;
        seen += 1;
    }
    return out;
}

/**
 * Highlights `code` for `lang`, returning an HTML string of `hljs-*` token
 * spans. Synchronous (works during SSR). Unknown languages fall back to
 * escaped plain text so nothing ever throws or renders raw markup. In the
 * browser, a language outside the web set renders as plain text until it
 * loads; called inside `$derived`, the result updates when it arrives.
 */
export function highlight(code: string, lang?: string): string {
    ensureRegistered();
    const key = (lang ?? '').toLowerCase().trim();
    const resolved = ALIASES[key] ?? key;
    if (EXTRA_LANGUAGES.has(resolved) && !extraLanguagesReady(hljs)) {
        return escapeHtml(code);
    }
    if (resolved && hljs.getLanguage(resolved)) {
        try {
            const value = hljs.highlight(code, { language: resolved, ignoreIllegals: true }).value;
            if (resolved === 'bash' && !value.includes('hljs-')) {
                return highlightPmCommand(code);
            }
            return value;
        } catch {
            return escapeHtml(code);
        }
    }
    return escapeHtml(code);
}
