// Entry for make.fun bounty boost-x-daily-20261205-0800, "Boost make.fun's newest posts on X".
// The entry is the four replies on X from @0xMemeshe, one under a different make.fun post each,
// every reply carrying make.fun and the play code makefun-mandolin-pepper-terrier.
// main.ts itself only copies POSTS.json from the bot directory to the output directory.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The four posts of the entry, in order. Nothing else may be submitted.
const POSTS: readonly string[] = [
  "https://x.com/0xMemeshe/status/2129452717588533263",
  "https://x.com/0xMemeshe/status/2129453133374046573",
  "https://x.com/0xMemeshe/status/2129453326265962540",
  "https://x.com/0xMemeshe/status/2129454414494834935",
];

const postId = (url: string): string => url.slice(url.lastIndexOf("/") + 1);

const sourcePath = join(botDir, "POSTS.json");
const listed: string[] = JSON.parse(readFileSync(sourcePath, "utf8")).posts;
const listedIds = listed.map(postId);
const expectedIds = POSTS.map(postId);

if (
  listedIds.length !== expectedIds.length ||
  expectedIds.some((id) => !listedIds.includes(id))
) {
  throw new Error("POSTS.json does not list exactly the four posts of this entry");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));

process.exit(0);
