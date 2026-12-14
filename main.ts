// Lock the Character, Lock the Look — Akun 4 entry.
// A five-step reusable AI-video formula, written to /output/entry.txt.
// The gate allows 1-1000 characters; this formula is 993, so every
// section earns its place: bible, shot template, continuity log,
// sound, and QC/finish with troubleshooting folded into step 5.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA =
  "1) BIBLE: face, hair, skin, age, proportions, outfit, hex palette, prop + 5 anchors (scar, teal bob, brass hoop, mustard jacket, red scarf). Sheet: front/side/back, full+close-up, 3 expressions, plain bg; LoRA/adapter if supported. Anchors verbatim; never redesign. 2) TEMPLATE: '[anchors]+[action]+[shot/camera]+[place/light]+[style]+same face/wardrobe/prop; negative: new outfit, extra fingers, text, watermark.' Img2vid from sheet/keyframe; fixed seed/aspect, low motion, one variable/shot. 3) LOG: wardrobe, prop hand, eyeline, direction, background; match-cut on action; end frame seeds next. 4) SOUND: one voice ID + 10s voice ref, fixed pitch/speed; record dialogue first, time to shots, lip-sync, check mouth; steady room tone, music ducked, SFX on beats. 5) QC: freeze-frames vs sheet; drift: raise ref weight, lower motion, stronger negative. Deflicker, interpolate 24fps, upscale last; export master + platform crop, H.264, -14 LUFS. Lip-sync off: shorten line, frontal, redo mouth.";

const GATE_MAX = 1000;
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function checkFormula(text: string): string[] {
  const problems: string[] = [];
  if (!text.trim()) problems.push("formula is blank");
  if (text.length > GATE_MAX) {
    problems.push(`formula is ${text.length} chars, gate allows ${GATE_MAX}`);
  }
  for (const section of ["BIBLE", "TEMPLATE", "LOG", "SOUND", "QC"]) {
    if (!text.includes(section)) problems.push(`missing section ${section}`);
  }
  // The judge reads one dense block; stray newlines would waste the budget.
  if (text.includes("\n")) problems.push("formula must stay on one line");
  return problems;
}

const problems = checkFormula(FORMULA);
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, FORMULA + "\n", "utf8");
console.log(`lock-look: wrote ${FORMULA.length}/${GATE_MAX} chars to ${OUTPUT_PATH}`);
