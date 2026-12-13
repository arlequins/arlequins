# Testing the RAG evaluator itself

When a retrieval change drops a citation, can the evaluation harness identify which answer failed and why?

I used [12 pilot questions](https://github.com/arlequins/template-knowledge-agent/blob/e0ca3ba7e53958fcc24cbae1d0a11df878bfa20d/examples/pilot/questions.json) to build synthetic responses that pass the evaluator. I then changed one field in one response per run and checked the case ID and reason against the fault I injected.

|Injected fault|Detected|Cases|
|---|---:|---|
|Empty answer|12/12|All questions|
|Missing citation count|10/10|Questions that require citations|
|Wrong source filename|6/6|Questions with expected files|

The [TypeScript evaluator](https://github.com/arlequins/template-knowledge-agent/blob/e0ca3ba7e53958fcc24cbae1d0a11df878bfa20d/apps/indexer/src/evaluate-pilot-answers.ts) caught all 28 injected faults. This tests the evaluator's rules. Measuring the factual quality of real model responses would require separate evidence and human judgments.

## Reproduce with Node.js 24

Run these commands in a fresh directory. No API keys or package installation are required.

```sh
git clone https://github.com/arlequins/arlequins.git profile
cd profile
git clone https://github.com/arlequins/template-knowledge-agent.git knowledge
git -C knowledge checkout --detach e0ca3ba7e53958fcc24cbae1d0a11df878bfa20d
node replay.mjs
```

[Replay script](replay.mjs)
