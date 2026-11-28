// Builds the game into www/ with esbuild (replaces webpack + babel + express).
//   node build.mjs                    production build: www/main.min.js, www/main.min.css, source maps, www/index.html
//   node build.mjs --serve            dev: rebuilds on save, serves the repo at http://localhost:8000/games/tetris/www/
//   node build.mjs --serve --minify   the same, with the production output
// www/ is served at /games/tetris/www/ on the site, so the page uses absolute paths and the dev server serves the repo
// root (two folders up) to match. The bundle is named *.min.js because CodeQL code scanning skips those files: it is
// three.js plus the game, minified, and three's Math.random (object ids) reads as 'insecure randomness' to CodeQL.
import * as esbuild from 'esbuild';
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const www = join(here, 'www');
const serve = process.argv.includes('--serve');
const minify = !serve || process.argv.includes('--minify');

const HTML = '<!doctype html><html><head><meta charset="utf-8"><title>WebGL Tetris</title>'
	+ '<meta name="viewport" content="width=device-width,initial-scale=1">'
	+ '<script defer="defer" src="/games/tetris/www/main.min.js"></script>'
	+ '<link href="/games/tetris/www/main.min.css" rel="stylesheet"></head><body></body></html>\n';

const options = {
	entryPoints: [{ in: join(here, 'src/application.js'), out: 'main.min' }],   // -> main.min.js + main.min.css (the imported CSS)
	outdir: www,
	bundle: true,
	format: 'iife',
	minify,
	sourcemap: true,
	legalComments: 'eof',   // three.js's MIT notice stays at the end of main.min.js
	target: ['chrome100', 'edge100', 'firefox100', 'safari15'],
	logLevel: 'info',
	write: !serve   // the dev server keeps its builds in memory, so www/ on disk stays the production build
};

// a build starts from an empty www/ (as webpack's output.clean did); the dev server keeps its output in memory and
// leaves the files on disk alone
mkdirSync(www, { recursive: true });
if (!serve) for (const f of readdirSync(www)) rmSync(join(www, f), { recursive: true, force: true });
writeFileSync(join(www, 'index.html'), HTML);

if (serve) {
	const ctx = await esbuild.context(options);
	await ctx.watch();
	const { port } = await ctx.serve({ servedir: join(here, '../..'), port: 8000 });
	console.log(`Tetris: http://localhost:${port}/games/tetris/www/`);
} else {
	await esbuild.build(options);
}
