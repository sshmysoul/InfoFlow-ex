// Adds the 5-minute rounds that finished since the last run to results/<coin>-5m/<YYYY-MM>.csv
// and rewrites the tables in results/README.md. Node 20+, no dependencies:
//
//   node scripts/update-results.mjs
//
// One answer covers the last 24 hours, so a run that is missed or late leaves no gap.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENDPOINT = "https://infoflow.xyz/api/exchange/v1/px/updown/record";
const USER_AGENT = "InfoFlow-results/1.0 (+https://github.com/sshmysoul/InfoFlow-ex)";
const COINS = [
  ["btc", "Bitcoin"],
  ["eth", "Ethereum"],
  ["sol", "Solana"],
];
const ROUND_MS = 5 * 60 * 1000;
const RESULTS = { u: "Up", d: "Down", v: "Void" };
const HEADER = "round_start_utc,result";
const START = "<!-- results:start -->";
const END = "<!-- results:end -->";

/** The rounds in one answer that have a result, oldest first. Throws when the answer is not what we expect. */
export function roundsOf(record, coin) {
  const fail = (what) => new Error(`${coin}: ${what}`);
  if (record?.series !== `${coin}-up-or-down-5m`) throw fail(`unexpected series ${record?.series}`);
  if (Number(record.windowMs) !== ROUND_MS) throw fail(`unexpected round length ${record.windowMs}`);
  const fromMs = Number(record.recent?.fromMs);
  if (!Number.isSafeInteger(fromMs) || fromMs % ROUND_MS !== 0) throw fail(`unexpected start ${record.recent?.fromMs}`);
  const { marks } = record.recent;
  if (typeof marks !== "string" || !/^[udv.]+$/.test(marks)) throw fail("unexpected marks");
  return [...marks].flatMap((mark, i) =>
    mark === "." ? [] : [{ start: new Date(fromMs + i * ROUND_MS).toISOString().replace(".000Z", "Z"), result: RESULTS[mark] }],
  );
}

/** Rounds by the month they started in (UTC), e.g. "2026-12" */
export function monthsOf(rounds) {
  const months = new Map();
  for (const round of rounds) {
    const month = round.start.slice(0, 7);
    months.set(month, [...(months.get(month) ?? []), round]);
  }
  return months;
}

/** One month's file with these rounds added. A result that was already published never changes. */
export function mergeCsv(text, rounds) {
  const [header, ...lines] = text === "" ? [HEADER] : text.trimEnd().split("\n");
  if (header !== HEADER) throw new Error(`unexpected header: ${header}`);
  const results = new Map(lines.map((line) => line.split(",")));
  for (const { start, result } of rounds) {
    const published = results.get(start);
    if (published !== undefined && published !== result) {
      throw new Error(`${start} was published as ${published}, the site now says ${result}`);
    }
    results.set(start, result);
  }
  const rows = [...results].sort(([a], [b]) => (a < b ? -1 : 1)).map((row) => row.join(","));
  return `${[HEADER, ...rows].join("\n")}\n`;
}

const number = (value) => value.toLocaleString("en-US");
/** Rounded so that Up and Down add up to 100% */
const share = (up, rounds) => (rounds === 0 ? 0 : Math.round((up * 1000) / rounds));
const percent = (permille) => `${(permille / 10).toFixed(1)}%`;
const row = (cells) => `| ${cells.join(" | ")} |`;

function countTable(title, records, period) {
  return [
    row([title, "Rounds", "Up", "Down", "Longest run of Up", "Longest run of Down"]),
    "|---|---:|---:|---:|---:|---:|",
    ...records.map(({ name, record }) => {
      const { up, down, longestUp, longestDown } = record.periods[period];
      const upShare = share(up, up + down);
      return row([name, number(up + down), percent(upShare), percent(1000 - upShare), longestUp, longestDown]);
    }),
  ];
}

function followTable(records) {
  const cell = ({ rounds, up }) => (rounds === 0 ? "—" : `${percent(share(up, rounds))} of ${number(rounds)}`);
  const runs = records[0].record.after.length;
  return [
    row(["In a row", ...records.flatMap(({ name }) => [`${name}, after Up`, `${name}, after Down`])]),
    `|---|${"---:|".repeat(records.length * 2)}`,
    ...Array.from({ length: runs }, (_, i) =>
      row([
        i === runs - 1 ? `${i + 1} or more` : i + 1,
        ...records.flatMap(({ record }) => [cell(record.after[i].up), cell(record.after[i].down)]),
      ]),
    ),
  ];
}

function tablesOf(records, nowMs) {
  const since = Math.min(...records.map(({ record }) => Number(record.sinceMs)));
  return [
    `Updated ${new Date(nowMs).toISOString().slice(0, 16).replace("T", " ")} UTC.`,
    "",
    ...countTable("Last 30 days", records, "month"),
    "",
    ...countTable(`Since ${new Date(since).toISOString().slice(0, 10)}`, records, "all"),
    "",
    "How often the next round goes Up, by how many rounds in a row went the same way before it:",
    "",
    ...followTable(records),
  ].join("\n");
}

async function readOr(path, fallback) {
  try {
    return await readFile(path, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

async function getJson(url) {
  const response = await fetch(url, { headers: { "user-agent": USER_AGENT }, signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

/** Everything is fetched and checked before the first file is written */
export async function updateResults({ root, get = getJson, nowMs = Date.now() }) {
  const records = await Promise.all(
    COINS.map(async ([coin, name]) => ({ coin, name, record: await get(`${ENDPOINT}?series=${coin}-up-or-down-5m`) })),
  );
  const files = new Map();
  for (const { coin, record } of records) {
    for (const [month, rounds] of monthsOf(roundsOf(record, coin))) {
      const path = join(root, "results", `${coin}-5m`, `${month}.csv`);
      files.set(path, mergeCsv(await readOr(path, ""), rounds));
    }
  }
  const readmePath = join(root, "results", "README.md");
  const readme = await readFile(readmePath, "utf8");
  const [from, to] = [readme.indexOf(START), readme.indexOf(END)];
  if (from === -1 || to < from) throw new Error("results/README.md: the table markers are missing");
  files.set(readmePath, `${readme.slice(0, from + START.length)}\n${tablesOf(records, nowMs)}\n${readme.slice(to)}`);
  for (const [path, text] of files) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, text);
  }
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] === self) await updateResults({ root: dirname(dirname(self)) });
