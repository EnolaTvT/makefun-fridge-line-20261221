import { mkdirSync, writeFileSync } from "node:fs";

// Final polish: "bare heel" pins it to 2 AM, "your cheesecake" makes the
// grudge personal, and the deadpan last sentence lands the punchline.
const line =
  "It's 2 AM: you thank Alexa for the weather, Siri for directions, then kick me shut with your bare heel. I kept your cheesecake alive.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
