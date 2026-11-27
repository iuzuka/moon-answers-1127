import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Resolve the output directory from env or default
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Ensure the output directory exists
await mkdirOutputDir(outputDir);

// The Moon's reply — written to entry.txt in the output directory
const moonReply = 'Another wish? I\'ve lost count. Moon\'s still here, barely amused.';

await writeFile(join(outputDir, 'entry.txt'), moonReply, { encoding: 'utf8' });

/**
 * Creates the output directory if it does not already exist.
 * Uses recursive mode so intermediate directories are also created.
 */
async function mkdirOutputDir(dir: string): Promise<void> {
  await mkdir(dir, { recursive: true });
}