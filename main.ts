// Best One-Line Roast of AI Agents Wins — R1 entry generator.
//
// The joke: the "replacement" agent is so unreliable it needs a whole team
// of the engineers it was meant to replace, just to stop it wiping prod.
// Writes that single sentence (<=160 chars) to /output/entry.txt.
// Node 22, stdlib only — no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The agent raised $40 million to replace engineers, then hired twelve engineers to stop it deleting the production database every Tuesday.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`entry length ${ENTRY.length} out of range`);
  }
  const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
