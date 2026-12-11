// A dog's one-line Yelp review of living with its owner.
// Final: management favours Kevin the robot vacuum over the resident dog,
// yet Sunday laundry service is good enough to renew the lease for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "4/5 stars: Management apologizes to Kevin the robot vacuum for bumping my water bowl, never to me. Docked one; Sunday's dryer-warmed blanket is why I keep renewing the lease.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
console.log(review);
