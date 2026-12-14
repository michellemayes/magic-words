/**
 * Bundles the retrieval engine into the Claude Code plugin.
 *
 * Installing a plugin copies its directory into a cache — no npm install runs,
 * nothing is fetched, and files outside the plugin directory do not come with
 * it. So the TypeScript that the site runs is bundled into one dependency-free
 * ES module and checked in beside `SKILL.md`. That is a generated artefact in
 * version control, which is normally a smell; the alternative is a second
 * implementation of the ranking that would drift from the measured one, which
 * is worse. CI runs this script and fails if the committed output differs, so
 * it cannot go stale quietly.
 */

import { build } from 'vite'
import { chmodSync, readFileSync, writeFileSync } from 'node:fs'

const NOTICE = `#!/usr/bin/env node
/*
 * GENERATED FILE — do not edit.
 *
 * Built from src/ by \`npm run build:skill\` in
 * https://github.com/michellemayes/magic-words, so that this skill is one
 * self-contained directory with no install step. Edit the corpus or the
 * ranking there and rebuild; edits made here are lost on the next build.
 */
`

const BUNDLES = [
  { entry: 'src/skill/cli.ts', outDir: 'plugins/magic-words/skills/magic-words', fileName: 'magic-words.mjs' },
  // The MCP server: same corpus and ranking, plus the MCP SDK, still one file.
  { entry: 'src/mcp/main.ts', outDir: 'plugins/magic-words/mcp', fileName: 'server.mjs' },
]

for (const { entry, outDir, fileName } of BUNDLES) {
  const outFile = `${outDir}/${fileName}`

  await build({
    // Not the site's config: no React plugin, no test block, nothing that would
    // pull a browser assumption into a file that runs under node.
    configFile: false,
    logLevel: 'warn',
    // Vite resolves browser exports by default; the MCP SDK ships a browser
    // shim that has no stdio, so ask for the node builds.
    resolve: { conditions: ['node', 'import', 'module', 'default'] },
    build: {
      outDir,
      emptyOutDir: false,
      copyPublicDir: false,
      // Legible on purpose. This file gets reviewed in diffs like any other, and
      // the bulk of it is the corpus, which minifying would not shrink much.
      minify: false,
      target: 'node20',
      lib: {
        entry,
        formats: ['es'],
        fileName: () => fileName,
      },
      rollupOptions: {
        // Node built-ins stay imports; everything else is inlined, so the
        // output is genuinely standalone.
        external: [/^node:/],
        output: { banner: '#!/usr/bin/env node' },
      },
    },
  })

  // Vite writes the banner but not the note explaining why the file is here.
  const bundled = readFileSync(outFile, 'utf8')
  writeFileSync(outFile, bundled.replace(/^#!\/usr\/bin\/env node\n/, NOTICE))

  // bin/magic-words and the npm bin exec these directly.
  chmodSync(outFile, 0o755)

  const kb = (Buffer.byteLength(readFileSync(outFile)) / 1024).toFixed(0)
  console.log(`bundled → ${outFile} (${kb} kB)`)
}
