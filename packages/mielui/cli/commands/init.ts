import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import * as clack from '@clack/prompts';
import pc from 'picocolors';
import { CONFIG_FILE, DEFAULT_CONFIG, loadConfig, saveConfig } from '../config';
import { BASE_PEER_DEPENDENCIES, loadRegistryIndex, PINNED_BASE_VERSIONS } from '../registry';
import {
    declaredDependencies,
    detectPackageManager,
    installCommand,
    installFile,
    installNotices
} from '../utils/project';
import { ok, warn } from '../utils/ui';

import { resolveThemeCss } from './theme';

export type InitOptions = {
    cwd: string;
    yes: boolean;
    preset?: string;
};

/** Shared files every mielui project needs before any component lands. */
export async function baseFiles() {
    const index = await loadRegistryIndex();
    const files = new Set<string>(['ui.css']);
    for (const component of index.components) {
        for (const file of component.sharedFiles) {
            files.add(file);
        }
    }
    return [...files].sort();
}

export async function init(options: InitOptions) {
    const { cwd, yes } = options;

    clack.intro(pc.bgMagenta(pc.black(' mielui init ')));

    if (await loadConfig(cwd)) {
        clack.outro(
            `${CONFIG_FILE} already exists -- run ${pc.cyan('mielui add <component>')} instead.`
        );
        return;
    }

    const isSvelte =
        existsSync(path.join(cwd, 'svelte.config.js')) ||
        existsSync(path.join(cwd, 'svelte.config.ts')) ||
        (existsSync(path.join(cwd, 'src', 'routes')) &&
            existsSync(path.join(cwd, 'vite.config.ts')));
    if (!isSvelte) {
        warn(`no svelte.config.js found in ${cwd} -- Mielui expects a Svelte 5 project.`);
    }

    let dir = DEFAULT_CONFIG.dir;
    let alias = DEFAULT_CONFIG.alias;
    if (!yes) {
        const dirAnswer = await clack.text({
            message: 'Where should mielui components live?',
            defaultValue: DEFAULT_CONFIG.dir,
            placeholder: DEFAULT_CONFIG.dir
        });
        if (clack.isCancel(dirAnswer)) {
            clack.cancel('init cancelled.');
            return;
        }
        dir = dirAnswer || DEFAULT_CONFIG.dir;

        const aliasAnswer = await clack.text({
            message: 'Import alias for that directory?',
            defaultValue: DEFAULT_CONFIG.alias,
            placeholder: DEFAULT_CONFIG.alias
        });
        if (clack.isCancel(aliasAnswer)) {
            clack.cancel('init cancelled.');
            return;
        }
        alias = aliasAnswer || DEFAULT_CONFIG.alias;
    }

    const config = { ...DEFAULT_CONFIG, dir, alias, components: {} };
    const preset = options.preset
        ? await resolveThemeCss(options.preset, config.registry, cwd)
        : undefined;
    if (
        preset &&
        (existsSync(path.join(cwd, dir, 'theme.css')) ||
            existsSync(path.join(cwd, dir, 'styles.css')))
    ) {
        throw new Error(
            'theme.css or styles.css already exists. Move these files before initializing with a preset.'
        );
    }

    const spinner = clack.spinner();
    spinner.start('Installing theme tokens and shared utilities');
    await installNotices(cwd, dir);
    for (const file of await baseFiles()) {
        await installFile(cwd, dir, file, alias, false);
    }
    if (preset) {
        await writeFile(path.join(cwd, dir, 'theme.css'), `${preset.css}\n`, { flag: 'wx' });
        await writeFile(
            path.join(cwd, dir, 'styles.css'),
            "@import './ui.css';\n@import './theme.css';\n",
            { flag: 'wx' }
        );
    }
    await saveConfig(cwd, config);
    spinner.stop(
        `Installed ${pc.cyan(`${dir}/ui.css`)}, utils, shared modules, and ${CONFIG_FILE}`
    );

    const declared = await declaredDependencies(cwd);
    const missing = BASE_PEER_DEPENDENCIES.filter((dep) => !declared.has(dep));
    if (missing.length > 0) {
        const pm = detectPackageManager(cwd);
        warn(`missing peer dependencies: ${missing.map((d) => pc.yellow(d)).join(', ')}`);
        const specifiers = missing.map((dep) => {
            const version = PINNED_BASE_VERSIONS[dep];
            return version ? `${dep}@${version}` : dep;
        });
        console.log(`  install with ${pc.cyan(installCommand(pm, specifiers))}`);
    }

    ok(
        `import ${pc.cyan(`${dir}/${preset ? 'styles' : 'ui'}.css`)} in your root layout or app stylesheet.`
    );
    clack.outro(
        `Ready -- run ${pc.cyan('mielui add button')} to install a component, or ${pc.cyan('mielui add *')} for all components.`
    );
}
