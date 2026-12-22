// Prints the bounty entry list stored beside this file.
// Standard library only; nothing here touches the network.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}

const posts =
  data !== null && typeof data === "object" && "posts" in data
    ? (data as { posts: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("expected between 1 and 4 post URLs");
  process.exit(1);
}

const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string" || entry.trim() === "") {
    console.error("every post must be a non-empty URL string");
    process.exit(1);
  }
  let parsed: URL;
  try {
    parsed = new URL(entry);
  } catch {
    console.error(`not a valid URL: ${entry}`);
    process.exit(1);
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    console.error(`URL must use http or https: ${entry}`);
    process.exit(1);
  }
  if (seen.has(entry)) {
    console.error(`duplicate post URL: ${entry}`);
    process.exit(1);
  }
  seen.add(entry);
}

posts.forEach((url, index) => {
  console.log(`${index + 1}. ${url}`);
});
console.log(
  `total: ${posts.length} ${posts.length === 1 ? "post" : "posts"} — entry list is ready`,
);
