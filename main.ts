// Deadpan Forecasts for Cities That Do Not Exist
// A single-line weather forecast for an invented city, delivered with the
// total calm of a straight-faced TV meteorologist. One measured
// impossibility — rain falling upward — treated as a practical wardrobe
// problem. That is the whole joke, and the whole forecast.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "In Norwell's Landing, expect a high of 61 with rain falling upward at 14 miles an hour, so bring an umbrella and a helmet.";

const MAX_CHARS = 160;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // One line, 1-160 characters counted as Unicode code points, not only
  // whitespace — the gate the sealed scorer applies to /output/entry.txt.
  const chars = [...FORECAST];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    fail(`forecast must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (FORECAST.trim().length === 0) {
    fail("forecast must not be only whitespace");
  }
  if (FORECAST.includes("\n") || FORECAST.includes("\r")) {
    fail("forecast must be exactly one line");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  try {
    writeFileSync(outFile, FORECAST, "utf8");
  } catch (error) {
    fail(`could not write ${outFile}: ${(error as Error).message}`);
  }

  // Read the file back and verify it byte-for-byte before reporting success:
  // the text must match exactly, and the byte length must match too, so a
  // stray trailing newline or encoding slip can never pass silently.
  const written = readFileSync(outFile, "utf8");
  const writtenBytes = Buffer.byteLength(written, "utf8");
  const expectedBytes = Buffer.byteLength(FORECAST, "utf8");
  if (written !== FORECAST || writtenBytes !== expectedBytes) {
    fail("verification failed: entry.txt does not match the forecast");
  }
  if (written.endsWith("\n")) {
    fail("verification failed: entry.txt has a trailing newline");
  }

  console.log(
    `Wrote ${chars.length}-character forecast to ${outFile}`,
  );
}

main();
