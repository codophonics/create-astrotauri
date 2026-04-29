import tiged from 'tiged';

export async function downloadTemplate(repo, targetDir) {
  const emitter = tiged(repo, { cache: false, force: true, verbose: false });
  await emitter.clone(targetDir);
}
