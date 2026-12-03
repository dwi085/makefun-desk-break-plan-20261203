// Seven-Day Desk-Break Plan — make.fun entry
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes one single-line, seven-day desk-break plan for office workers
// to /output/entry.txt. One routine per day, five minutes or less, no
// equipment: gentle stretches, eye rest, posture work and a breathing
// reset. Every move is slow and gentle; the plan itself tells the reader
// to stop if anything hurts. Fully deterministic: no clock, no random
// input, no network — two runs write byte-identical output.
//
// Gate (RULES.txt): /output/entry.txt, UTF-8, 1 to 1000 characters,
// not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// One line. Days carry their own time of day so a beginner can follow
// the plan cold, straight down the list, without guessing when to do it.
const ENTRY =
  "7-Day Desk-Break Plan - 5 min a day, no equipment. Move gently; stop if it hurts. " +
  "Day 1 Mon 10:00 Neck and shoulders: 10 shoulder rolls each way, 5 chin tucks held 5 sec, ear-to-shoulder stretch 20 sec each side. " +
  "Day 2 Tue 10:00 Eyes: every 20 min, look 20 ft away for 20 sec, 10 slow blinks, palm eyes 30 sec, eye circles 5 each way. " +
  "Day 3 Wed 10:00 Posture: sit tall, squeeze shoulder blades 5 sec x5, hands clasped behind back, chest stretch 20 sec, stand, reach arms up 20 sec. " +
  "Day 4 Thu 15:00 Back: seated twist 20 sec each side, side bend 20 sec each side, seated cat-cow 5 rounds. " +
  "Day 5 Fri 15:00 Breathing: box breathing 4-4-4-4 x4 rounds; drop shoulders on each exhale, unclench jaw. " +
  "Day 6 Sat 11:00 Legs and hips: seated march 20 steps, ankle circles 10 each foot, seated calf stretch 20 sec each leg. " +
  "Day 7 Sun 11:00 Full reset: favourite move from each day, 30 sec each, slow breathing throughout, finish standing tall, shoulders back.";

function main(): void {
  // Create /output if needed. Never delete it: the grader owns the
  // directory and removing it can fail with EPERM in the sandbox.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY + "\n", "utf8");
  console.log(`wrote ${OUT_FILE} (${ENTRY.length} chars + newline)`);
}

main();

