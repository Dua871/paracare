import 'dotenv/config';
import { execFile } from 'node:child_process';
import { access } from 'node:fs/promises';
import path from 'node:path';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

const backupPath = process.argv[2];
if (!backupPath) {
  throw new Error('Usage: npm run restore:db -- <backup.dump>');
}
if (process.env.CONFIRM_DATABASE_RESTORE !== 'I_UNDERSTAND') {
  throw new Error('Set CONFIRM_DATABASE_RESTORE=I_UNDERSTAND before restoring');
}

const resolvedPath = path.resolve(backupPath);
await access(resolvedPath);

await new Promise((resolve, reject) => {
  const executable = process.env.PG_RESTORE_PATH || 'pg_restore';
  const child = execFile(
    executable,
    [
      '--clean',
      '--if-exists',
      '--no-owner',
      '--exit-on-error',
      '--dbname',
      databaseUrl,
      resolvedPath,
    ],
    { windowsHide: true },
    (error) => (error ? reject(error) : resolve()),
  );

  child.stderr?.on('data', (chunk) => process.stderr.write(chunk));
});

console.log(`Database restored from: ${resolvedPath}`);
