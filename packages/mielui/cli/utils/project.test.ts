import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, test } from 'vitest';

import { declaredDependencies, detectPackageManager, installCommand, installFile } from './project';

const tempDirs: string[] = [];

async function tempDir() {
    const dir = await mkdtemp(path.join(tmpdir(), 'mielui-project-'));
    tempDirs.push(dir);
    return dir;
}

afterEach(async () => {
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

describe('detectPackageManager', () => {
    for (const [file, expected] of [
        ['pnpm-lock.yaml', 'pnpm'],
        ['yarn.lock', 'yarn'],
        ['bun.lock', 'bun'],
        ['bun.lockb', 'bun']
    ] as const) {
        test(`detects ${expected} from ${file}`, async () => {
            const cwd = await tempDir();
            await writeFile(path.join(cwd, file), '');
            expect(detectPackageManager(cwd)).toBe(expected);
        });
    }

    test('prefers an explicit manager over stale lockfiles', async () => {
        const cwd = await tempDir();
        await writeFile(
            path.join(cwd, 'package.json'),
            JSON.stringify({ packageManager: 'pnpm@10.34.5' })
        );
        await writeFile(path.join(cwd, 'bun.lock'), '');
        expect(detectPackageManager(cwd)).toBe('pnpm');
    });

    test('builds a Bun install command for consumer dependencies', () => {
        expect(installCommand('bun', ['@ui-sdk/svelte@0.1.0-beta.24', 'cnfast'])).toBe(
            'bun add @ui-sdk/svelte@0.1.0-beta.24 cnfast'
        );
    });

    test('defaults to npm without a recognized lockfile', async () => {
        expect(detectPackageManager(await tempDir())).toBe('npm');
    });
});

describe('declaredDependencies', () => {
    test('unions dependencies, devDependencies, and peerDependencies', async () => {
        const cwd = await tempDir();
        await writeFile(
            path.join(cwd, 'package.json'),
            JSON.stringify({
                dependencies: { svelte: '^5' },
                devDependencies: { tailwindcss: '^4' },
                peerDependencies: { cnfast: '^0.0.8' }
            })
        );

        expect(await declaredDependencies(cwd)).toEqual(
            new Set(['svelte', 'tailwindcss', 'cnfast'])
        );
    });

    test('returns an empty set for a missing package.json', async () => {
        expect(await declaredDependencies(await tempDir())).toEqual(new Set());
    });

    test('returns an empty set for malformed package.json', async () => {
        const cwd = await tempDir();
        await writeFile(path.join(cwd, 'package.json'), '{ invalid json');
        expect(await declaredDependencies(cwd)).toEqual(new Set());
    });
});

describe('installFile', () => {
    test('creates nested files and rewrites package imports', async () => {
        const cwd = await tempDir();
        const result = await installFile(
            cwd,
            'src/lib/mielui',
            'components/button/button.svelte',
            '$lib/mielui',
            false
        );
        const source = await readFile(
            path.join(cwd, 'src/lib/mielui/components/button/button.svelte'),
            'utf8'
        );

        expect(result).toBe('created');
        expect(source).toContain('$lib/mielui');
        expect(source).not.toContain('@mielui/svelte');
    });

    test('leaves an existing file untouched unless overwrite is enabled', async () => {
        const cwd = await tempDir();
        const target = path.join(cwd, 'src/lib/mielui/components/button/button.svelte');
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, '// consumer-owned\n');

        expect(
            await installFile(
                cwd,
                'src/lib/mielui',
                'components/button/button.svelte',
                '$lib/mielui',
                false
            )
        ).toBe('skipped');
        expect(await readFile(target, 'utf8')).toBe('// consumer-owned\n');

        expect(
            await installFile(
                cwd,
                'src/lib/mielui',
                'components/button/button.svelte',
                '$lib/mielui',
                true
            )
        ).toBe('overwritten');
        expect(await readFile(target, 'utf8')).not.toBe('// consumer-owned\n');
    });

    test('rejects traversal and absolute registry paths', async () => {
        const cwd = await tempDir();
        await expect(
            installFile(cwd, 'src/lib/mielui', '../../evil.txt', '$lib/mielui', false)
        ).rejects.toThrow('unsafe registry file path');
        await expect(
            installFile(
                cwd,
                'src/lib/mielui',
                path.join(tmpdir(), 'evil.txt'),
                '$lib/mielui',
                false
            )
        ).rejects.toThrow('unsafe registry file path');
    });
});
