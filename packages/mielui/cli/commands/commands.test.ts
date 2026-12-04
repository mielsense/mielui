import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { DEFAULT_THEME } from '../../src/themes/theme';
import { DEFAULT_CONFIG, loadConfig, saveConfig } from '../config';
import { add } from './add';
import { init } from './init';
import { addTheme } from './theme';

const tempDirs: string[] = [];
const originalFetch = globalThis.fetch;

async function tempProject() {
    const cwd = await mkdtemp(path.join(tmpdir(), 'mielui-command-'));
    tempDirs.push(cwd);
    await writeFile(path.join(cwd, 'svelte.config.js'), 'export default {};\n');
    await writeFile(
        path.join(cwd, 'package.json'),
        JSON.stringify({
            private: true,
            dependencies: {
                svelte: '^5.0.0',
                tailwindcss: '^4.0.0',
                cnfast: '^0.0.8',
                '@ui-sdk/core': '0.1.0-beta.24',
                '@ui-sdk/svelte': '0.1.0-beta.24',
                '@hugeicons/core-free-icons': '^4.3.0',
                'tailwind-variants': '^3.0.0',
                'fuse.js': '^7.0.0'
            }
        })
    );
    return cwd;
}

async function initializedProject() {
    const cwd = await tempProject();
    await init({ cwd, yes: true });
    return cwd;
}

afterEach(async () => {
    globalThis.fetch = originalFetch;
    process.exitCode = 0;
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

describe('init command', () => {
    test('creates the default config and base files non-interactively', async () => {
        const cwd = await tempProject();
        await init({ cwd, yes: true });

        expect(await loadConfig(cwd)).toEqual(DEFAULT_CONFIG);
        expect(existsSync(path.join(cwd, DEFAULT_CONFIG.dir, 'ui.css'))).toBe(true);
        expect(existsSync(path.join(cwd, DEFAULT_CONFIG.dir, 'utils.ts'))).toBe(true);
    });
});

describe('add command', () => {
    test('installs and records a component with rewritten imports', async () => {
        const cwd = await initializedProject();
        await add(['button'], { cwd, yes: false, overwrite: false });

        const source = await readFile(
            path.join(cwd, DEFAULT_CONFIG.dir, 'components/button/button.svelte'),
            'utf8'
        );
        const config = await loadConfig(cwd);
        expect(source).toContain('$lib/mielui');
        expect(source).not.toContain('@mielui/svelte');
        expect(config?.components.button).toMatch(/^\d+\.\d+\.\d+$/);
    });

    test('suggests the exact ui-sdk versions the component was built against', async () => {
        const cwd = await initializedProject();
        await writeFile(
            path.join(cwd, 'package.json'),
            JSON.stringify({
                private: true,
                dependencies: {
                    svelte: '^5.0.0',
                    tailwindcss: '^4.0.0'
                }
            })
        );
        const log = vi.spyOn(console, 'log').mockImplementation(() => {});

        try {
            await add(['popover'], { cwd, yes: false, overwrite: false });
            const output = log.mock.calls.flat().join('\n');

            expect(output).toContain('@ui-sdk/svelte@0.1.0-beta.24');
            expect(output).toContain('@ui-sdk/core@0.1.0-beta.24');
        } finally {
            log.mockRestore();
        }
    });

    test('preserves consumer files unless overwrite is requested', async () => {
        const cwd = await initializedProject();
        const target = path.join(cwd, DEFAULT_CONFIG.dir, 'components/button/button.svelte');
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, '// consumer-owned\n');

        await add(['button'], { cwd, yes: false, overwrite: false });
        expect(await readFile(target, 'utf8')).toBe('// consumer-owned\n');
    });

    test('rejects unknown components without writing component files', async () => {
        const cwd = await initializedProject();
        await add(['buttom'], { cwd, yes: false, overwrite: false });

        expect(process.exitCode).toBe(1);
        expect(existsSync(path.join(cwd, DEFAULT_CONFIG.dir, 'components/button'))).toBe(false);
        expect((await loadConfig(cwd))?.components).toEqual({});
    });
});

describe('source attribution', () => {
    test('init copies package notices and preserves the project license', async () => {
        const cwd = await tempProject();
        const projectLicense = 'Consumer project license\n';
        await writeFile(path.join(cwd, 'LICENSE'), projectLicense);
        await init({ cwd, yes: true });

        for (const name of ['LICENSE', 'LICENSE-COSS', 'UPSTREAM.md']) {
            const expected = await readFile(new URL(`../../${name}`, import.meta.url), 'utf8');
            const actual = await readFile(
                path.join(cwd, DEFAULT_CONFIG.dir, 'notices', 'mielui', name),
                'utf8'
            );
            expect(actual).toBe(expected);
        }
        expect(await readFile(path.join(cwd, 'LICENSE'), 'utf8')).toBe(projectLicense);
    });

    test('add backfills notices for an existing config and is repeatable', async () => {
        const cwd = await tempProject();
        const projectLicense = 'Consumer project license\n';
        await writeFile(path.join(cwd, 'LICENSE'), projectLicense);
        await saveConfig(cwd, { ...DEFAULT_CONFIG, dir: '.', components: {} });

        await add(['button'], { cwd, yes: false, overwrite: false });
        await add(['button'], { cwd, yes: false, overwrite: false });

        for (const name of ['LICENSE', 'LICENSE-COSS', 'UPSTREAM.md']) {
            const expected = await readFile(new URL(`../../${name}`, import.meta.url), 'utf8');
            expect(await readFile(path.join(cwd, 'notices', 'mielui', name), 'utf8')).toBe(
                expected
            );
        }
        expect(await readFile(path.join(cwd, 'LICENSE'), 'utf8')).toBe(projectLicense);
    });
});

describe('theme command', () => {
    test('writes a bundled preset without network access', async () => {
        const cwd = await initializedProject();
        await addTheme('default', { cwd });

        const css = await readFile(path.join(cwd, DEFAULT_CONFIG.dir, 'theme.css'), 'utf8');
        expect(css.startsWith('/* Mielui theme */')).toBe(true);
        expect(css).toContain(':root');
    });

    test('writes a validated remote v2 theme', async () => {
        const cwd = await initializedProject();
        await saveConfig(cwd, { ...DEFAULT_CONFIG, registry: 'https://registry.example' });
        globalThis.fetch = (() =>
            Promise.resolve(
                new Response(JSON.stringify({ ...DEFAULT_THEME, slug: 'remote', brand: '#0066cc' }))
            )) as unknown as typeof fetch;

        await addTheme('remote', { cwd });
        const css = await readFile(path.join(cwd, DEFAULT_CONFIG.dir, 'theme.css'), 'utf8');
        expect(css.startsWith('/* Mielui theme */')).toBe(true);
        expect(css).toContain('--color-primary: #0066cc');
    });

    test('reports registry failures without writing theme.css', async () => {
        const cwd = await initializedProject();
        await saveConfig(cwd, { ...DEFAULT_CONFIG, registry: 'https://registry.example' });
        globalThis.fetch = (() =>
            Promise.resolve(new Response(null, { status: 404 }))) as unknown as typeof fetch;

        await addTheme('missing', { cwd });
        expect(process.exitCode).toBe(1);
        expect(existsSync(path.join(cwd, DEFAULT_CONFIG.dir, 'theme.css'))).toBe(false);
    });

    test('reports network failures without writing theme.css', async () => {
        const cwd = await initializedProject();
        await saveConfig(cwd, { ...DEFAULT_CONFIG, registry: 'https://registry.example' });
        globalThis.fetch = (() => Promise.reject(new Error('offline'))) as unknown as typeof fetch;

        await addTheme('remote', { cwd });
        expect(process.exitCode).toBe(1);
        expect(existsSync(path.join(cwd, DEFAULT_CONFIG.dir, 'theme.css'))).toBe(false);
    });
});
