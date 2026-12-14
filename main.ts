// Lock the Character, Lock the Look entry by Akun 4.
// Writes the entry text to /output/entry.txt (ENTRY_OUTPUT overrides for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "1) BIBLE: face, hair, skin, age, proportions, outfit, palette, prop + 5 anchors (scar, teal bob, brass hoop, mustard jacket, red scarf). Sheet: front/side/back, full+close-up, 3 expressions, plain bg; LoRA/adapter if supported. Anchors verbatim always; never redesign. 2) TEMPLATE: '[anchors]+[action]+[shot/camera]+[place/light]+[style]+same face/wardrobe/prop; negative: new outfit, extra fingers, text, watermark.' Image-to-video from sheet/keyframe; fixed seed/aspect, low motion, one variable/shot. 3) LOG: wardrobe, prop hand, eyeline, direction, background; match-cut on action; end frame seeds next. 4) SOUND: one voice ID, fixed pitch/speed; record dialogue first, time to shots, lip-sync, check mouth close-ups; steady room tone, music ducked, SFX on beats. 5) QC: freeze-frames vs sheet; drift: raise ref weight, lower motion, strengthen negative. Deflicker, interpolate 24fps, upscale last; export 1080x1920 H.264, -14 LUFS. Lip-sync off: shorten line, frontal shot, redo mouth only.";
const MAX_CHARS = 1000;
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function validate(entry: string): string[] {
  const problems: string[] = [];
  if (!entry.trim()) problems.push("entry is blank");
  if (entry.length > MAX_CHARS) problems.push(`entry is ${entry.length} chars, over ${MAX_CHARS}`);
  return problems;
}

const problems = validate(ENTRY);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
