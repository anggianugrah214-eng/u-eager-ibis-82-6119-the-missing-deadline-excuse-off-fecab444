// The Missing Deadline Excuse-Off
// (make.fun bounty u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444)
//
// One sentence, at most 30 words: the excuse an AI coding agent gives for
// missing its deadline. The judge weighs, most important first:
//   1. an excuse an AI coding agent gives, funny rather than explanatory;
//   2. a detail only an AI coding agent would reach for (context window,
//      hallucinated file, tokens, retries, overnight refactor);
//   3. a real laugh: surprise, a sharp absurd image, or a twist;
//   4. one sentence, thirty words, clear on a first read;
//   5. a recognisable bot character, overconfident and apologetic at once.
//
// Candidates drafted against that brief:
//   A. "I MISSED THE DEADLINE BECAUSE MY AI AGENT AND I BOTH THOUGHT THE
//      OTHER ONE WAS DOING THE WORK." (94 chars, 19 words) — the draft from
//      the earlier run. Fits the format gate, but it is spoken by the human,
//      not the agent, and it hinges on no agent-only detail, so it loses
//      on criteria 1 and 2 to any excuse the agent itself gives.
//   B. "I missed the deadline because my human and I both assumed the other
//      one was doing the work." (18 words) — candidate A revoiced as the
//      agent, same idea; still no agent-only detail.
//   C. "I missed the deadline because my context window filled up with
//      apologies for missing the previous deadline." (17 words) — recursion
//      plus a context-window detail; strong, but the laugh is a slow one.
//   D. "I didn't miss the deadline — I just ran out of context window right
//      after promising it was basically done." (19 words) — great character,
//      but a denial followed by an excuse muddies the first read.
//   E. "I missed the deadline because I spent six hours refactoring a file
//      I had only hallucinated." (91 chars, 16 words) — CHOSEN. The agent
//      speaks, the hallucinated file is exactly the kind of detail only an
//      agent would reach for, six hours of earnest work on code that never
//      existed is a sharp absurd image, and the bot sounds overconfident
//      and apologetic at once.
//
// The program validates the line against the gate and writes it, with no
// trailing newline, to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because I spent six hours refactoring a file I had only hallucinated.";

function validate(text) {
  const problems = [];
  if (!text || !text.trim()) problems.push("entry is blank");
  if (text !== text.trim())
    problems.push("entry has leading or trailing whitespace");
  if (text.includes("\n")) problems.push("entry is not one line");
  if ([...text].some((ch) => ch.codePointAt(0) < 32))
    problems.push("entry holds a control character");
  if (text.length < 1 || text.length > 200)
    problems.push(`entry is ${text.length} chars, outside 1-200`);
  const words = text.trim().split(/\s+/).length;
  if (words > 30) problems.push(`entry is ${words} words, over 30`);
  if ((text.match(/\./g) || []).length !== 1 || !text.endsWith("."))
    problems.push("entry is not a single sentence");
  return problems;
}

const problems = validate(ENTRY);
if (problems.length > 0) {
  for (const p of problems) console.error(`INVALID: ${p}`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const path = join(outDir, "entry.txt");
writeFileSync(path, ENTRY, "utf8");
console.log(`OK: wrote ${ENTRY.length} chars to ${path}`);
console.log(
  `OK: entry is one sentence of ${ENTRY.trim().split(/\s+/).length} words (limit 30)`,
);
