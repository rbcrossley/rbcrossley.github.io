import { execFileSync } from 'node:child_process';
import { relative, resolve, sep } from 'node:path';

export function getLastCommitDate(contentId: string): Date | null {
  const filePath = relative(
    process.cwd(),
    resolve(process.cwd(), 'src', 'content', 'blog', contentId),
  ).split(sep).join('/');
  const output = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();

  if (!output) {
    console.warn(
      `No Git commit history found for blog post "${contentId}". Using its published date as the last-updated date.`,
    );
    return null;
  }

  const commitDate = new Date(output);
  if (Number.isNaN(commitDate.getTime())) {
    throw new Error(`Invalid Git commit date for blog post "${contentId}": ${output}`);
  }

  return commitDate;
}
