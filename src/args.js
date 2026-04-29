const FLAGS = ['title', 'identifier', 'description', 'repo'];

export function parseArgs(argv) {
  const out = { positional: [], help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') {
      out.help = true;
      continue;
    }
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      const key = (eq === -1 ? a.slice(2) : a.slice(2, eq)).replace(/-/g, '_');
      let value;
      if (eq !== -1) {
        value = a.slice(eq + 1);
      } else {
        value = argv[++i];
      }
      if (FLAGS.includes(key)) {
        out[key] = value;
      } else {
        throw new Error(`unknown option: --${key}`);
      }
      continue;
    }
    out.positional.push(a);
  }
  return out;
}
