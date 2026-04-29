import { spawn } from 'node:child_process';

export async function initGit(cwd, remote) {
  await run('git', ['init', '-b', 'main'], cwd);
  await run('git', ['add', '.'], cwd);
  await run('git', ['commit', '-m', 'chore: initial scaffold from @codophonics/astrotauri-template'], cwd);
  if (remote) {
    await run('git', ['remote', 'add', 'origin', remote], cwd);
  }
}

function run(cmd, args, cwd) {
  return new Promise((resolveP, rejectP) => {
    const child = spawn(cmd, args, { cwd, stdio: 'ignore' });
    child.on('error', rejectP);
    child.on('exit', (code) => {
      if (code === 0) resolveP();
      else rejectP(new Error(`${cmd} ${args.join(' ')} exited with code ${code}`));
    });
  });
}
