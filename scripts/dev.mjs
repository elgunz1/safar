import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2).flatMap((argument) => {
  if (argument === '--strictPort') return [];
  return [argument === '--host' ? '--hostname' : argument];
});
const child = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'dev', ...args], {
  stdio: 'inherit',
});
child.on('exit', (code) => { process.exitCode = code ?? 1; });
