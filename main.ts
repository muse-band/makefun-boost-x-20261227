// Boost X entry: copy the post list to the output directory.
// The house reads POSTS.json from the repository itself; this program
// only has to finish cleanly and write identical bytes on both runs.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not a post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log(`copied ${parsed.posts.length} post address(es) to ${outputDir}/POSTS.json`);
