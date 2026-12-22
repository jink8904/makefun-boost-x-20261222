// Lists the posts named in POSTS.json after checking the list is sane.
// Node standard library only; no network access anywhere.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));

function fail(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(join(folder, "POSTS.json"), "utf8"));
} catch {
  fail("the file is missing or is not valid JSON");
}

const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : undefined;

if (!Array.isArray(posts)) fail("expected an object with a posts array");
if (posts.length < 1 || posts.length > 4)
  fail(`expected 1 to 4 posts, found ${posts.length}`);

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || post.trim() === "")
    fail("every post must be a non-empty string");
  let url: URL;
  try {
    url = new URL(post);
  } catch {
    fail(`not a URL: ${post}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:")
    fail(`URL must start with http:// or https://: ${post}`);
  if (seen.has(post)) fail(`duplicate post: ${post}`);
  seen.add(post);
}

posts.forEach((post, i) => console.log(`${i + 1}. ${post}`));
const missing = 4 - posts.length;
console.log(
  missing === 0
    ? `total: ${posts.length} — the entry list is complete`
    : `total: ${posts.length} — ${missing} more to reach four`,
);
