// Approach: locate the sole .in file in /input and write /output/<id>.out.
// Strip the final LF when present, then split on LF to recover logical lines.
// A zero-byte input still yields one empty line, so it produces one "true".
// Scan each line left to right, ignoring every non-bracket character.
// Map brackets to indices in "([{)]}": 0..2 are openers, 3..5 their closers.
// Push an opener's index; a closer must pop the matching opener index (j - 3).
// Any mismatched closer, closer on an empty stack, or leftover opener is false.
// Return early on a mismatch; otherwise the line is true when the stack is empty.
// Edge cases: empty lines, plain text, nesting, crossing pairs, Unicode text.
// Each line is independent, so state never leaks across line boundaries.
// Complexity: O(n) time for the whole input and O(d) memory for depth d.
// Input lines are never trimmed; only LF separates them, as specified.
import {mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs';

mkdirSync('/output', {recursive: true});
const name = readdirSync('/input').find(f => f.endsWith('.in'));
const id = name.slice(0, -3);
const text = readFileSync(`/input/${name}`, 'utf8');
const lines = (text.endsWith('\n') ? text.slice(0, -1) : text).split('\n');

const brackets = '([{)]}';
const out = lines.map(line => {
  const stack = [];
  for (const ch of line) {
    const i = brackets.indexOf(ch);
    if (i < 0) continue;
    if (i < 3) stack.push(i);
    else if (stack.pop() !== i - 3) return 'false';
  }
  return stack.length ? 'false' : 'true';
}).join('\n') + '\n';

writeFileSync(`/output/${id}.out`, out);
