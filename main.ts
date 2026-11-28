import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Tiny logger: writes to stderr with prefix
function log(msg: string): void { process.stderr.write(`log: ${msg}\n`); }

// Validate each line is non-empty UTF-8 under 240 chars.
// Exits code 1 on first failure with self-worded error.
function validateLines(lines: string[]): boolean {
  for (const line of lines) {
    if (line.length === 0) { log('error: encountered an empty line'); process.exit(1); }
    if (line.length > 240) { log(`error: line exceeds 240-char limit (got ${line.length})`); process.exit(1); }
  }
  return true;
}

// Resolve output dir from env or default
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Moon's reply, validated line by line
const moonReply = 'Another wish? I\'ve lost count. Moon\'s still here, barely amused.';
const replyLines = moonReply.split('\n');

// Validate before proceeding
if (!validateLines(replyLines)) process.exit(1);

// Ensure output directory exists (recursive)
await mkdirOutputDir(outputDir);

// Write the moon reply to entry.txt
await writeFile(join(outputDir, 'entry.txt'), moonReply, { encoding: 'utf8' });

/** Creates output dir if missing (recursive). */
async function mkdirOutputDir(dir: string): Promise<void> { await mkdir(dir, { recursive: true }); }