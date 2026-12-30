// makefun-bus-past-stop: one-sentence excuse from the bus itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry =
  "You waved through the drizzle, my wipers waved back twice before I could stop them, and by the time we'd finished being polite I'd sailed past your stop like a very large, very sorry boat.";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", entry + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, entry + "\n", "utf8");
  }
}

writeEntry();
