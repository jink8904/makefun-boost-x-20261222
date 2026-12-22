// Validates the POSTS.json entry list for the 23 December 2026
// Boost X bounty before the list is handed in.
//
// The file must contain an object with a "posts" array holding
// one to four X status URLs, all from the same account, with no
// repeats. A sound list is echoed back with its size and the
// process exits 0; anything else exits non-zero with a reason.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 4;
const STATUS_PATH = /^\/([A-Za-z0-9_]+)\/status\/(\d+)\/?$/;

function reject(reason: string): never {
  console.error(`invalid entry list: ${reason}`);
  process.exit(1);
}

function readEntryList(): string[] {
  const folder = dirname(fileURLToPath(import.meta.url));
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(join(folder, "POSTS.json"), "utf8"));
  } catch {
    reject("POSTS.json is missing or is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    reject('expected an object like {"posts": [...]}');
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0) {
    reject('"posts" must be a non-empty array');
  }
  if (posts.length > LIMIT) {
    reject(`at most ${LIMIT} posts may be entered, found ${posts.length}`);
  }

  const urls: string[] = [];
  let account: string | null = null;
  for (const item of posts) {
    if (typeof item !== "string") {
      reject("every entry must be a URL string");
    }
    let url: URL;
    try {
      url = new URL(item);
    } catch {
      reject(`unparsable URL: ${item}`);
    }
    if (url.protocol !== "https:") {
      reject(`only https URLs are accepted: ${item}`);
    }
    if (url.hostname !== "x.com" && url.hostname !== "twitter.com") {
      reject(`post URL must be on x.com: ${item}`);
    }
    const match = STATUS_PATH.exec(url.pathname);
    if (!match) {
      reject(`not an X status URL: ${item}`);
    }
    if (account === null) {
      account = match[1].toLowerCase();
    } else if (match[1].toLowerCase() !== account) {
      reject("all posts must come from one X account");
    }
    if (urls.includes(item)) {
      reject(`repeated post: ${item}`);
    }
    urls.push(item);
  }
  return urls;
}

const entry = readEntryList();
entry.forEach((url, i) => console.log(`post ${i + 1}: ${url}`));
console.log(`ready: ${entry.length} of at most ${LIMIT} posts entered`);
