import { mkdirSync, writeFileSync } from "node:fs";

// Final polish: "bare heel" pins it to 2 AM, "your cheesecake" makes the
// grudge personal, and the deadpan last sentence lands the punchline.
const line =
  "It's 2 AM: you thank Alexa for the weather, Siri for directions, then kick me shut with your bare heel. I kept your cheesecake alive.";

if (line.length > 139 || line.includes("\n")) {
  throw new Error(`entry must be one line of at most 139 characters, got ${line.length}`);
}

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, line, "utf8");
