// Checks every generated clip, name and folder against a fingerprint of Neural DSP's MIDI Command Clips pack.
// Run with: node test/clips.test.mjs
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
const core = page.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const catalogue = vm.runInNewContext(core + ';catalogue', { TextEncoder, Uint8Array });
const md5 = data => createHash('md5').update(data).digest('hex');

// Each fingerprint is the md5 of "md5  ./folder/name.mid" lines, sorted by path in byte order.
const expected = {
  qc: [3510, 'aa2f3fdf3999e3e352a4e803a117e99c'],
  mini: [3512, 'f67e839fcb764306ef491f352f679ef3'],
  nano: [88, 'e454d02d56fbbba6136459e01855cff9'],
};
for (const [device, [count, fingerprint]] of Object.entries(expected)) {
  const files = catalogue(device).map(c => [`./${c.folder}/${c.name}.mid`, md5(c.bytes())]);
  files.sort((a, b) => Buffer.compare(Buffer.from(a[0]), Buffer.from(b[0])));
  const ok = files.length === count && md5(files.map(([path, sum]) => `${sum}  ${path}\n`).join('')) === fingerprint;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${device}: ${files.length} clips`);
  if (!ok) process.exitCode = 1;
}
