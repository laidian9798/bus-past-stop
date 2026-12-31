// Bus Past Stop — a one-sentence excuse, told by the bus.
//
// The whole entry is the sentence below. This file exists to put it
// in entry.txt exactly as written, and to complain loudly if anyone
// (including a future me) edits it into something that no longer
// scans as one breathless excuse.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "You waved at my windshield for eleven seconds like I was a taxi, nobody inside pulled my cord, and my heater had finally warmed up, so I kept rolling.";

// The joke lands in this order: the long wave, the taxi insult,
// the silent cord, the cosy heater, and then the rolling verdict.
// If a beat moves or vanishes, it is a different (worse) sentence.
const beats: string[] = [
  "eleven seconds",
  "like I was a taxi",
  "pulled my cord",
  "heater had finally warmed up",
  "so I kept rolling",
];

function insist(ok: boolean, complaint: string): void {
  if (!ok) throw new Error(`bus refuses to roll: ${complaint}`);
}

function checkShape(line: string): void {
  insist(line.length > 0, "the excuse is empty");
  insist(line.length <= 280, `too long at ${line.length} characters`);
  insist(line === line.trim(), "stray whitespace at either end");
  insist(!/[\r\n\t]/.test(line), "it has to stay on a single line");
  insist(!line.includes("  "), "double space sneaked in");

  // One sentence means one full stop, saved for the very end.
  const periods = [...line].filter((ch) => ch === ".").length;
  insist(periods === 1, `expected one period, found ${periods}`);
  insist(line.endsWith("."), "the period belongs at the end");
  insist(!/[!?;:]/.test(line), "no extra sentence punctuation");
  insist(line.endsWith("so I kept rolling."), "it must end by rolling on");
  insist(line.startsWith("You waved at my windshield"), "open on the wave");

  // A proper sentence opens with a capital, and this excuse needs
  // enough words to stack its beats without rambling past one breath.
  insist(/^[A-Z]/.test(line), "the first letter must be capitalised");
  const words = line.split(" ").length;
  insist(words >= 20 && words <= 35, `word count out of range: ${words}`);
}

function checkBeats(line: string): void {
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    insist(at > cursor, `beat out of order or missing: "${beat}"`);
    cursor = at;
  }

  // It is the bus talking, so the possessives have to be the bus's.
  for (const mine of ["my windshield", "my cord", "my heater"]) {
    insist(line.includes(mine), `the bus lost its "${mine}"`);
  }
}

function checkCommas(line: string): void {
  // Three commas, three excuses stacked before the verdict:
  // after the taxi, after the cord, after the heater.
  const commas = [...line].filter((ch) => ch === ",").length;
  insist(commas === 3, `expected three commas, found ${commas}`);
  insist(!line.includes(",,"), "doubled comma");
  for (const joint of ["taxi, nobody", "cord, and", "warmed up, so"]) {
    insist(line.includes(joint), `comma joint missing: "${joint}"`);
  }
}

checkShape(excuse);
checkBeats(excuse);
checkCommas(excuse);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
const payload = Buffer.from(excuse + "\n", "utf8");
writeFileSync(target, payload);

// Read it straight back: what landed on disk, byte for byte,
// is the only version that counts.
const landed = readFileSync(target);
insist(landed.equals(payload), "entry.txt does not match the sentence");
insist(
  landed.toString("utf8") === excuse + "\n",
  "entry.txt text drifted on the way out",
);

console.log(excuse);
console.log(`(${excuse.length} characters, written to ${target})`);
