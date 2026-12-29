// Prints one JSON line when the user has left comments in a Sharpner file that no agent has answered yet.
// Usage: node watch.mjs <fileId> [http://localhost:5199]
const [fileId, origin = "http://localhost:5199"] = process.argv.slice(2);
if (!fileId) {
  console.error("Usage: node watch.mjs <fileId> [origin]");
  process.exit(2);
}

const POLL_MS = 1500;
const QUIET_MS = 4000;
const LONGEST_WAIT_MS = 20_000;
const FAILURES_BEFORE_NOTICE = 5;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function call(name, args) {
  const response = await fetch(`${origin}/mcp`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
    signal: AbortSignal.timeout(10_000),
  });
  const { result, error } = await response.json();
  if (error || result.isError) throw new Error(error?.message ?? result.content[0].text);
  return JSON.parse(result.content[0].text);
}

async function openThreads() {
  const threads = [];
  for (let offset = 0; offset !== null; ) {
    const page = await call("list_comments", { fileId, offset, limit: 50 });
    threads.push(...page.threads);
    offset = page.nextOffset;
  }
  return threads;
}

const checked = new Map();
const reported = new Set();

/** The user's messages since the last answer of an agent, for each open thread. */
async function unanswered() {
  const found = [];
  for (const thread of await openThreads()) {
    const version = JSON.stringify(thread);
    let waiting = checked.get(thread.id);
    if (waiting?.version !== version) {
      const { messages } = await call("get_comment_thread", { fileId, threadId: thread.id });
      const answered = messages.findLastIndex((message) => message.author.agent);
      waiting = { version, messages: messages.slice(answered + 1) };
      checked.set(thread.id, waiting);
    }
    const fresh = waiting.messages.filter((message) => !reported.has(message.id));
    if (fresh.length > 0) found.push({ thread, fresh });
  }
  return found;
}

let failures = 0;
let since = 0;
let lastChange = 0;
let lastSeen = "";
for (;;) {
  try {
    const found = await unanswered();
    if (failures >= FAILURES_BEFORE_NOTICE) console.log(JSON.stringify({ event: "sharpner-back" }));
    failures = 0;
    const now = Date.now();
    const seen = found.flatMap(({ fresh }) => fresh.map((message) => message.id)).join();
    if (seen !== lastSeen) {
      if (!lastSeen) since = now;
      lastChange = now;
      lastSeen = seen;
    }
    if (seen && (now - lastChange >= QUIET_MS || now - since >= LONGEST_WAIT_MS)) {
      const comments = found.map(({ thread, fresh }) => ({
        threadId: thread.id,
        page: thread.pageName,
        node: thread.node && { id: thread.node.id, name: thread.node.name },
        at: { x: Math.round(thread.anchor.x), y: Math.round(thread.anchor.y) },
        text: fresh.map((message) => message.body).join("\n"),
      }));
      console.log(JSON.stringify({ event: "comments", comments }));
      for (const { fresh } of found) for (const message of fresh) reported.add(message.id);
      lastSeen = "";
    }
  } catch (error) {
    failures += 1;
    if (failures === FAILURES_BEFORE_NOTICE) console.log(JSON.stringify({ event: "sharpner-away", reason: error.message }));
  }
  await sleep(POLL_MS);
}
