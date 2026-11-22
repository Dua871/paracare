import 'dotenv/config';
import { execFile } from 'node:child_process';
import { mkdir, readdir, stat, unlink } from 'node:fs/promises';
import path from 'node:path';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

const backupDir = path.resolve(process.env.BACKUP_DIR || 'backups');
const retentionDays = Number(process.env.BACKUP_RETENTION_DAYS || 30);
const executable = process.env.PG_DUMP_PATH || 'pg_dump';

await mkdir(backupDir, { recursive: true, mode: 0o700 });

const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const filePath = path.join(backupDir, `paracare-${stamp}.dump`);

await new Promise((resolve, reject) => {
  const child = execFile(
    executable,
    ['--dbname', databaseUrl, '--format=custom', '--no-owner', '--file', filePath],
    { windowsHide: true },
    (error) => (error ? reject(error) : resolve()),
  );

  child.stderr?.on('data', (chunk) => process.stderr.write(chunk));
});

const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
for (const name of await readdir(backupDir)) {
  if (!name.endsWith('.dump')) continue;
  const fullPath = path.join(backupDir, name);
  const info = await stat(fullPath);
  if (info.mtimeMs < cutoff) await unlink(fullPath);
}

console.log(`Backup created: ${filePath}`);
