import { readFile, cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Invalid TV version');
const build = new URL(process.env.TV_NETWORK_CA ? '../output/tv-build-network/' : `../output/tv-${version}-clean/`, import.meta.url);
execFileSync('rm', ['-rf', fileURLToPath(build)]);
await mkdir(build, { recursive: true });
execFileSync('cp', ['-R', fileURLToPath(new URL('../app/', import.meta.url)), fileURLToPath(new URL('app/', build))]);
await rm(new URL('app/service-token.js', build), { force: true });
await writeFile(new URL('app/service-token.js', build), 'window.tvService=true;');
await cp(new URL('../LICENSE', import.meta.url), new URL('app/LICENSE', build));
await mkdir(new URL('app/vendor/', build), { recursive: true });
await cp(new URL('../node_modules/shaka-player/dist/shaka-player.compiled.js', import.meta.url), new URL('app/vendor/shaka-player.compiled.js', build));
await cp(new URL('../node_modules/shaka-player/LICENSE', import.meta.url), new URL('app/vendor/SHAKA-LICENSE', build));
execFileSync('cp', ['-R', fileURLToPath(new URL('../service/', import.meta.url)), fileURLToPath(new URL('service/', build))]);
await cp(new URL('../LICENSE', import.meta.url), new URL('service/LICENSE', build));
for (const file of ['server.mjs', 'auth.mjs', 'bilibili.mjs', 'wbi.mjs', 'https-response.mjs', 'media-proxy.mjs', 'media-routing.mjs', 'playback-mappings.mjs', 'video-info.mjs', 'web-region.mjs']) await cp(new URL(`../${file}`, import.meta.url), new URL(`service/${file}`, build));
await cp(new URL('../vendor/bilibili-accelerator/', import.meta.url), new URL('service/vendor/bilibili-accelerator/', build), { recursive: true });
execFileSync('mkdir', ['-p', fileURLToPath(new URL('service/node_modules/', build))]);
for (const name of ['qrcode', 'pngjs', 'dijkstrajs']) await cp(new URL(`../node_modules/${name}/`, import.meta.url), new URL(`service/node_modules/${name}`, build), {
  recursive: true,
  filter: path => !/ \d+\.[^/]+$/.test(path)
});
if (process.env.TV_NETWORK_CA) await cp(process.env.TV_NETWORK_CA, new URL('service/network-ca.pem', build));
execFileSync('ares-package', ['--no-minify', fileURLToPath(new URL('app/', build)), fileURLToPath(new URL('service/', build)), '-o', fileURLToPath(build)], { stdio: 'inherit' });
