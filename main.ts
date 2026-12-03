import * as fs from "node:fs";
import * as path from "node:path";

// Seven-day desk-break plan: one routine a day, five minutes or less,
// no equipment. Stretches, eye rest, posture work and a breathing reset,
// all gentle enough for a beginner to follow cold.
const DAYS: string[] = [
  "Mon \u2014 Neck & shoulders: slow neck rolls, 5 each way, then 10 shoulder shrugs. Breathe easy, never force it.",
  "Tue \u2014 Eyes: the 20-20-20 rule \u2014 every 20 minutes look 20 feet away for 20 seconds; finish with 10 slow blinks.",
  "Wed \u2014 Spine: seated twist, hold 20 seconds each side; then lace fingers, stretch arms up, breathe deep.",
  "Thu \u2014 Legs: stand, 10 calf raises holding your desk, then a 30-second hip-flexor stretch each side.",
  "Fri \u2014 Hands: wrist circles, 10 each way; spread fingers wide, make fists; repeat twice, gently.",
  "Sat \u2014 Breath: box breathing \u2014 in 4, hold 4, out 4, hold 4 \u2014 for 2 minutes, shoulders down.",
  "Sun \u2014 Full reset: repeat your favourite move from each day, 1 minute each, then 3 slow deep breaths. Done!",
];

const plan = DAYS.join("\n");
if (DAYS.length !== 7 || plan.length < 1 || plan.length > 1000) {
  throw new Error(`plan must be 7 days and 1 to 1000 characters, got ${DAYS.length} days, ${plan.length} characters`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, "entry.txt");
fs.writeFileSync(file, plan, { encoding: "utf8" });
fs.chmodSync(file, 0o644);
