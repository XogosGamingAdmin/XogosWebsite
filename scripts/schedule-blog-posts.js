/**
 * Assign release times to scheduled blog posts.
 *
 *   node scripts/schedule-blog-posts.js          # write releaseAt/publishedAt
 *   node scripts/schedule-blog-posts.js --check  # print the schedule only
 *
 * Reads content/blog-schedule.json:
 *   timeZone, time   release time of day, e.g. "America/New_York", "08:00"
 *                    (Eastern time: EST in winter, EDT in summer)
 *   days             weekdays that get a post, e.g. ["Mon", ..., "Sat"]
 *   start            first date the queue may use (YYYY-MM-DD)
 *   fixed            { "<folder>/<slug>": "YYYY-MM-DD" } posts tied to a date
 *                    (seasonal); their day is taken out of the queue
 *   queue            ["<folder>/<slug>", ...] released one per day, in order
 *
 * Paths are relative to content/posts, without ".md". The script writes
 * `releaseAt` (ISO time with offset) and `publishedAt` ("December 16, 2026")
 * into each post's frontmatter. The site hides a post until its releaseAt
 * (lib/blog/release.ts), so after this runs and the change is deployed, posts
 * go live on their own. Re-running is safe: it rewrites the same values.
 */

const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "content/posts");
const PLAN_FILE = path.join(ROOT, "content/blog-schedule.json");
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const plan = JSON.parse(fs.readFileSync(PLAN_FILE, "utf8"));
const checkOnly = process.argv.includes("--check");

/** Offset of `timeZone` at a UTC instant, as "+HH:MM" / "-HH:MM". */
function offsetAt(timeZone, utcMs) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "longOffset",
  }).formatToParts(new Date(utcMs));
  const name = parts.find((p) => p.type === "timeZoneName").value; // "GMT-05:00"
  return name === "GMT" ? "+00:00" : name.replace("GMT", "");
}

/** ISO string for the local release time on a YYYY-MM-DD date. */
function releaseIso(date, time, timeZone) {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  // Use the offset in effect around that local time (noon UTC is safe for US zones).
  const offset = offsetAt(timeZone, Date.UTC(y, m - 1, d, 12));
  const pad = (n) => String(n).padStart(2, "0");
  return `${date}T${pad(hh)}:${pad(mm)}:00${offset}`;
}

function displayDate(date) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function addDays(date, n) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

function weekday(date) {
  const [y, m, d] = date.split("-").map(Number);
  return DAY_NAMES[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

/** Set (or add) a `key: "value"` line in a Markdown file's frontmatter. */
function setFrontmatter(file, key, value) {
  const text = fs.readFileSync(file, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`No frontmatter in ${file}`);
  const line = `${key}: "${value}"`;
  const re = new RegExp(`^${key}:.*$`, "m");
  const front = re.test(match[1])
    ? match[1].replace(re, line)
    : `${match[1]}\n${line}`;
  fs.writeFileSync(file, text.replace(match[1], front));
}

// Build the schedule
const schedule = [];
const taken = new Set();
for (const [post, date] of Object.entries(plan.fixed || {})) {
  if (taken.has(date)) throw new Error(`Two fixed posts on ${date}`);
  taken.add(date);
  schedule.push({ post, date, kind: "fixed" });
}
let day = plan.start;
for (const post of plan.queue || []) {
  while (!plan.days.includes(weekday(day)) || taken.has(day)) {
    day = addDays(day, 1);
  }
  taken.add(day);
  schedule.push({ post, date: day, kind: "queue" });
  day = addDays(day, 1);
}
schedule.sort((a, b) => a.date.localeCompare(b.date));

// Validate, then write
const seen = new Set();
for (const entry of schedule) {
  if (seen.has(entry.post)) throw new Error(`Scheduled twice: ${entry.post}`);
  seen.add(entry.post);
  entry.file = path.join(POSTS_DIR, `${entry.post}.md`);
  if (!fs.existsSync(entry.file)) throw new Error(`Missing ${entry.file}`);
  entry.releaseAt = releaseIso(entry.date, plan.time, plan.timeZone);
}

for (const entry of schedule) {
  if (!checkOnly) {
    setFrontmatter(entry.file, "releaseAt", entry.releaseAt);
    setFrontmatter(entry.file, "publishedAt", displayDate(entry.date));
  }
  console.log(
    `${weekday(entry.date)} ${entry.releaseAt}  ${entry.kind.padEnd(5)}  ${entry.post}`
  );
}
console.log(
  `\n${schedule.length} posts ${checkOnly ? "checked" : "scheduled"}.` +
    (checkOnly ? "" : " Run `node scripts/merge-scraped-posts.js` next.")
);
