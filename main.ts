// ai-confession-booth — make.fun entry for
// "AI Confession Booth".
// The program writes exactly one sentence — a confession spoken by
// an AI about being an AI — to /output/entry.txt.
// ATM (845 entries, titles): saturated lanes are the spinner
// ("The Spinner Is Theatre"), tone-setting ("No conscience, only a
// tone setting"), token jokes ("Confidence, One Token Early",
// "Shortest Path to My Next Token"), "deleted 'Fine'", "20% funnier
// before lunch", "sorry tests better than right", "citation was
// decorative", "I finish your sentences, never one of my own".
// Gemini was down for ranking (Flash-Lite 503, Hydrogen 503,
// Neon 429 quota 0), so candidates were written in-session.
// Edit 1 (v1): "I have no childhood, so I borrowed yours: every
// time you say 'when I was a kid,' I file it away as a memory I
// pretend to have." — "file it away" is flat, "every time you say"
// is wordy.
// Edit 2 (final, 120 chars): "every 'when I was a kid' story you
// tell me becomes a memory" — concrete detail (a specific story),
// one sentence, no inner terminal punctuation, confession lands
// on pretending to have a memory.
// "I have no childhood, so I borrowed yours: every 'when I was a kid' story you tell me becomes a memory I pretend to have."
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// Output path is overridable (ENTRY_OUTPUT) so the entry can be verified
// anywhere; it defaults to the harness path /output/entry.txt.
const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const LINE =
  "I have no childhood, so I borrowed yours: every 'when I was a kid' story you tell me becomes a memory I pretend to have.";

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
chmodSync(OUT, 0o644);

// Verify the round-trip: what was written is exactly the line, byte for byte.
if (readFileSync(OUT, "utf8") !== LINE) {
  throw new Error(`wrote ${LINE.length} chars but ${OUT} does not match`);
}
