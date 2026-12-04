# Git workflow

- `main` is the default and production branch. Keep it ready to deploy.
- Start each change from an up-to-date `main` on a short-lived branch named
  `feat/<description>`, `fix/<description>`, or `chore/<description>`.
- Do not create a permanent `develop`, staging, or release branch unless the
  user requests one.
- Use `type(scope): description` for every commit and pull request title.
  Examples: `fix(button): restore focus` and `feat(dialog): add loading state`.
  Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
  `build`, `ci`, `chore`, `revert`. Use `!` before the colon for breaking changes.
- Prefer one focused change per pull request, usually linked to one issue. A PR
  may close multiple issues when they describe one inseparable change; split large
  issues across focused PRs when useful. Assign issues and PRs to the release
  milestone and collect notes under that version's changelog directory.
- Independent pull requests target `main`. Use stacks only when a change depends
  on another unmerged PR: the bottom PR targets `main`, and each dependent PR
  targets the branch below it. Document the dependency in each PR description.
  Do not stack independent work just because it shares a release milestone.
- Let required CI pass, then squash merge using each pull request title as its
  commit title. Merge dependent PRs from the bottom up, update remaining branch
  bases as needed, and delete branches after they are no longer needed.
- Keep the package version unchanged during feature work. Prepare the version
  bump in a final release PR after the milestone's agreed scope is complete.
- Vercel deploys production from `main` and previews from pull requests.
- Tag releases on `main` with annotated `v<version>` tags matching
  `packages/mielui/package.json`. Do not move or reuse an existing release tag.
- Mielui starts at `v0.1.0` and versions releases independently of Sivir UI.
  Creating a tag does not itself publish an npm package.
- Publishing a GitHub release triggers the npm workflow. Configure npm access
  first and follow `SETUP.md`; do not publish a release merely to create a tag.
- The initial repository import is one commit. Later tasks use the branch and
  pull request workflow above unless the user gives different instructions.

# Releasing a version

Read [SETUP.md's npm publishing procedure](SETUP.md#npm-publishing) before any
version bump, release preparation, tag, or npm publication. Keep that document
in sync when changing `.github/workflows/publish.yml` or release behavior.

- Read the current package version, npm registry versions, and existing GitHub
  tags/releases. Never infer the next version from an example in documentation.
- Update `packages/mielui/package.json`, the lockfile when affected, and
  `changelog/<version>/`. Do not bump unrelated workspace package versions.
- Run the full release gate, pass required PR checks, and merge into `main`
  before creating the matching annotated `v<version>` tag on the release commit.
- Publishing the GitHub Release triggers the verified-artifact npm workflow.
  A tag push or draft release does not. Preparing release docs or artifacts
  alone is not authorization to publish; follow the user's requested scope.
- For a first npm publication, follow the bootstrap-token procedure in
  `SETUP.md`. `npm trust` returns 404 for an unpublished package; do not keep
  retrying it or treat local `npm login` as GitHub Actions authorization.
- After bootstrap, configure trusted publishing for `mielsense/mielui`,
  `publish.yml`, environment `npm`, with direct publish permission. Remove and
  revoke the bootstrap token only after the trusted publisher is configured.
- The workflow currently publishes to `latest`; do not use it for prereleases
  without adding and verifying a separate npm channel first.
- After publication, verify the Publish workflow result and the exact version
  and dist-tag on npm. Report the release URL and install command. If a run
  fails, inspect npm before retrying; never overwrite a published version or
  move a release tag.

# Verification

Before reporting a change complete, run only the lightweight repository-level
gates from the repository root:

```sh
pnpm run format:check
pnpm run lint
```

Do not run formatting in write mode unless formatting files is part of the
task. Tests, type checks, builds, and package artifact verification are manual
verification only. Run them only when the user explicitly requests them,
including before a push or release:

```sh
pnpm run check
pnpm run test
pnpm run build
pnpm --dir=packages/mielui run verify:artifact
pnpm --dir=packages/mielui run verify:cli-artifact
```

When manual verification has not been requested, state that the full gates were
not run instead of running them automatically.

For a pre-release, invoke the `release-gate` skill or run:

```sh
pnpm run release-gate
```

That is the full publish bar: format, lint, audit, typecheck, unit/SSR tests, docs
browser tests, build, and packed artifact verification. Do not skip steps.

# Development Servers

Never stop, terminate, or send signals (including `SIGABRT`) to a development
server started by the user. If the user is already running a development server,
use that server for local verification instead of starting another one.

# Styling

Read and follow [`DESIGN.md`](DESIGN.md) for all UI and visual design work. It
is the repository's authority for composition, typography, rhythm, restraint,
responsive behavior, and visual review.

Use Tailwind CSS exclusively for styling. Never write raw CSS unless it is
absolutely required for the implementation.

# ui-sdk

Before using ui-sdk, follow the `ui-sdk` skill if it is installed, and read
`node_modules/@ui-sdk/svelte/docs/llms.txt`. To build a new component, also
search `node_modules/@ui-sdk/svelte/docs/core.md` by heading, and read
`rendering.md` next to it.

# Component Architecture

Before creating or changing a component's exported names, confirm the proposed
public API with the user. This includes component names, exported prop types,
variants, subcomponents, hooks, and utility exports. Do not add or change an
exported component API without that confirmation.

Components must meet a high quality bar:

- Define precise prop types that model the supported API, required and optional
  values, event-handler signatures, ref types, and mutually exclusive states.
  Do not use `any`, overly broad index signatures, or untyped rest props.
- Keep implementation details private. Export only names that form an
  intentional, minimal, composable public API.
- Do not write inline comments in component code. Add a concise docstring only
  when a non-obvious public contract or constraint cannot be expressed through
  naming and types.
- Use semantic HTML, preserve native element behavior, and forward props and
  refs only when the approved API requires them.
- Favor clear, focused components with explicit state and predictable behavior
  over clever abstractions or convenience exports.
- Sketch the composition before building: list the exported subparts and show
  one composed usage with a part omitted, reordered, or restyled. If every
  usage is just Root with props, the API is not composable. Decompose, or
  justify atomicity for genuinely Button-sized components.
- Map every visually distinct region (header row, summary counts, code
  surface, gutters) to an exported subpart or a documented snippet slot.
  Fusing regions into a single part so consumers cannot omit, reorder, or
  restyle them is prohibited.
- Render data-driven (high-level) props through the same public subparts
  consumers compose with, never a parallel private implementation.
- Expose computed summaries (counts, totals) as data (context with prop
  fallbacks) and as a renderable part, so both the high-level form and custom
  compositions read the same values.
- Make built-in user-facing text overridable. A component that renders its own
  words or accessible names takes an optional `labels` object on its Root (or on
  the single component), exports a `<Name>Labels` type with every key optional,
  and keeps English as the fallback. Use functions for strings that interpolate
  a value. Do not add one prop per string.
- Follow the shared state and context conventions:
  - **Context.** A family's contexts live in `context.ts`, a plain module with
    no runes. Create each with `createContext` from `@mielui/svelte/utils`,
    destructure it as `const { set: setXContext, get: getXContext } =
    createContext<XContext>('x')`, and export the type as `export type
    XContext`. Use `find` instead of `get` only for parts that can render
    without their root.
  - **Built-in text.** Labels reach parts through the family's main context
    or a `setXLabels(() => labels)` context. Follow the family's existing
    choice.
  - **Controllers.** State that outgrows a component goes in
    `controller.svelte.ts`, exporting `createXController(options)`. A
    narrower piece takes a role name, such as `frame.svelte.ts` or
    `stack.svelte.ts`. Pure helpers without runes go in plain `.ts` files.
  - **Options.** Factory options are a typed `ControllerOptions` (or
    `FrameOptions`, `StackOptions`...) object of getters: `readonly value: T`
    for inputs, and a `get`/`set` pair for writable values. Build them at the
    call site with `get value() { return value; }`. Do not pass
    `getValue: () => value` callbacks.
  - **Components.** A component keeps its markup, event wiring, and prop
    forwarding. Compute with `$derived` and keep `$effect` for DOM and
    external systems.
  - **Shared DOM work.** Observers and loops that several components need
    live in `components/_internal`. Use `observeThemeChanges` to react to
    theme changes.
  - **Props.** Name rest props `rest`, and merge classes as
    `cn(className, ...)`.
- Keep the component's docs page in sync with its API. New, changed, or
  removed subcomponents, props, and behaviors must be reflected in the page's
  usage prose, examples, and code snippets in the same change — never ship the
  API without its docs.

# Changelog

After every completed task, always write a release-note bullet to the docs
changelog:

`changelog/<next-release-version>/<change-type>.md`

The version is the next release to ship. If `0.2.8` is current and the next
release is `0.2.9`, write to `changelog/0.2.9/`. Use a change-type filename that
matches the work: `feature.md`, `fix.md`, `breaking.md`, or `docs.md`.

That file is the human changelog. It compiles into `/docs/changelog` and
`/changelog/<package-version>.md`. Keep bullets concise, factual, and focused on
externally relevant behavior. One concern per bullet. Do not narrate
implementation, file paths, or migration walkthroughs there.

## Docs changelog vs LLM changelog

Always write the docs changelog bullet. Also write
`changelog/<next-release-version>/llm.md` when a coding agent would need more
than that bullet to upgrade, compose, or avoid a footgun.

Write the LLM changelog for:

- Breaking or default-behavior changes (new required structure, inverted
  defaults, removed exports).
- Shared visual or overlay contracts other components must copy, not invent.
- Migrations where the old call site would still type-check but behave wrong.
- Changes an agent would mis-implement from a one-line note.

Do not write `llm.md` for copy tweaks, docs-only navigation, routine visual
polish, or dependency bumps that do not change how agents use Mielui.

`llm.md` is prose for agents, not a second bullet list. Explain the new
contract, what to stop doing, and how to compose the result. Do not paste the
docs changelog into it. The compiled page is `/changelog/<version>/llm.md`.

If `llm.md` already exists for that version, add a section for the new change
instead of creating another file.

# Formatting

Formatting is part of the code quality bar, not a cleanup task to defer. All
supported source, configuration, and documentation files must be formatted with
the repository's Biome configuration before review. Run `pnpm run format` while
editing and `pnpm run format:check` before considering formatting work complete.
Do not hand-format around Biome or disable it for individual files.

Write code for people to scan, review, debug, and safely modify. Compact code
is not concise when it hides structure. The following rules are mandatory:

- Put every `import` and `export` declaration on its own logical line. Use
  multi-line import or export specifiers when Biome wraps them.
- Write object, type, interface, tuple, and function parameter definitions
  across multiple lines when they contain several properties, parameters, or
  nested values. Keep one concern per line and use a trailing comma where
  Biome adds one.
- Use one statement per line. Never combine declarations, assignments,
  conditions, loops, or side effects with semicolons on a single line.
- Give every function, method, constructor, callback with non-trivial work, and
  control-flow branch a block body with its contents on separate lines. Do not
  write one-line functions or methods, including seemingly small async methods
  and constructors.
- Put `if`, `else`, `try`, `catch`, `finally`, loops, and `switch` bodies on
  their own indented lines. Always use braces for control flow, even when the
  body has one statement.
- Break long calls into a vertical structure: one argument or meaningful
  options property per line. Extract an intermediate variable when a chained
  expression, callback, or condition remains difficult to read after
  formatting.
- Group related declarations and methods together. Separate imports, types,
  constants, constructors, public methods, private helpers, and unrelated
  logical sections with a blank line. Do not insert blank lines inside a small,
  cohesive sequence of statements.
- Indent nested blocks consistently. Align closing delimiters with the line
  that opened their block; do not manually misalign wrapped expressions.
- Prefer descriptive intermediate names over deeply nested expressions. A
  small amount of vertical space is preferable to duplicated requests, nested
  ternaries, or dense `map`/`filter`/`reduce` chains.
- Preserve intentional surrounding organization, but reformat all touched code
  to these standards. Do not leave compressed code adjacent to expanded code.

The following style is prohibited, even if a formatter could technically keep
it on one line:

```ts
async account() { const user = await this.octokit.request("GET /user"); return { login: user.data.login, type: user.data.type }; }
```

Write it with readable vertical structure instead:

```ts
async account() {
  const user = await this.octokit.request("GET /user");

  return {
    login: user.data.login,
    type: user.data.type,
  };
}
```


# Shared design contracts

Every component and example must follow DESIGN.md's "Required shared appearance
and interaction contracts" section. Reuse shared control-edge, elevation, inset,
focus, press, and motion implementations. Do not invent a local replacement for
an existing contract. When a change establishes a shared rule, update DESIGN.md
and the relevant changelog guidance in the same change. Review both themes,
shadow toggles, reduced motion, and grouped-control seams before reporting visual
work complete.
