import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

export async function prompt(question, opts = {}) {
  const rl = createInterface({ input: stdin, output: stdout });
  try {
    const suffix = opts.default !== undefined ? ` (${opts.default || 'blank'})` : '';
    while (true) {
      const answer = (await rl.question(`${question}${suffix}: `)).trim();
      if (answer) return answer;
      if (opts.default !== undefined) return opts.default;
      if (opts.required) {
        console.log('  required.');
        continue;
      }
      return '';
    }
  } finally {
    rl.close();
  }
}
