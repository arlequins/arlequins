// Requires Node.js 24. No network access or model credentials at runtime.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { evaluatePilotAnswers } from './knowledge/apps/indexer/src/evaluate-pilot-answers.ts';

const { cases } = JSON.parse(readFileSync(new URL('./knowledge/examples/pilot/questions.json', import.meta.url)));
const controls = cases.map(c => ({
  caseId: c.id,
  answer: [c.id, ...(c.requiredTerms ?? [])].join(' '),
  citationCount: c.kind === 'refusal' ? 0 : 1,
  citations: (c.expectedFiles ?? []).map(filename => ({filename, content: 'Synthetic evidence for ' + c.id})),
}));
assert.equal(evaluatePilotAnswers(cases, controls).passed, true);

const tests = [
  ['missing answer', cases, a => { a.answer = ''; }],
  ['missing citation', cases.filter(c => c.kind !== 'refusal'), a => { a.citationCount = 0; }],
  ['missing expected source', cases.filter(c => c.expectedFiles?.length), a => { a.citations[0].filename = 'unrelated.txt'; }],
];
let total = 0;
for (const [reason, targets, mutate] of tests) {
  for (const c of targets) {
    const answers = structuredClone(controls);
    mutate(answers.find(a => a.caseId === c.id));
    const result = evaluatePilotAnswers(cases, answers);
    assert.equal(result.failures.length, 1);
    assert.equal(result.failures[0].caseId, c.id);
    assert.ok(result.failures[0].reasons.includes(reason));
    total++;
  }
  console.log(reason, targets.length);
}
assert.equal(total, 28);
console.log('Detected', total, 'synthetic faults.');
