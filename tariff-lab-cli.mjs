import {readFile, stat} from 'node:fs/promises';
import {compareTariffs} from './tariff-lab.mjs';
const [filename,...extra] = process.argv.slice(2);
if (!filename || extra.length || filename === '--help') {
  console.log('Usage: node tariff-lab-cli.mjs <scenario.json>\nInput: synthetic distances and illustrative tariffs only. Results are in KGS.');
  process.exitCode=filename === '--help' && !extra.length ? 0 : 2;
} else {
  try {
    const info = await stat(filename);
    if (!info.isFile() || info.size > 256*1024) throw new Error('Input must be a JSON file of at most 256 KiB.');
    const data = JSON.parse(await readFile(filename,'utf8'));
    const result = compareTariffs(data.distancesKm,data.plans);
    console.log(JSON.stringify(result,null,2));
  } catch {
    console.error('Invalid scenario. Check JSON format, numeric distances (0.1–300 km), unique plan names and nonnegative tariff values.');
    process.exitCode=1;
  }
}
