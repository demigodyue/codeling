# The code runner on AWS

The website is on Amplify (see [CONTRIBUTING.md](../CONTRIBUTING.md)). Nine languages can't run in a browser. Their code comes here:

```
browser ── gate (Lambda) ── runner (Lambda, no internet, no rights)
              └── ledger (what was spent this month)
```

- **gate/** checks each request, limits how many programs one visitor can run in a minute, and counts the cost in `ledger.mjs`.
- **The runner** is the same as in the containers (`runner/`), with `src/lambda.ts` in front. After each program it stops everything that is left and empties `/tmp`.
- **Between them** everything is closed with a key (`seal.mjs`). A program can reach the line on which Lambda hands out jobs, but can't read or fake anything there.
- **When it is busy:** a new AWS account runs 10 functions at a time, so about 5 programs. The website waits and tries again by itself.

## The monthly limit

AWS's own cost numbers can be a day late, so the gate counts for itself. Before a program starts, it puts aside the most that program can cost. If that doesn't fit under the limit any more, the program doesn't start, and the gate closes: AWS then turns requests away for free. On the first of the month it opens again.

It counts as if nothing were free, so the real bill is lower. The limits are `Cap` in `stack.yaml`: 7 dollars for live, 1 for test, 1 for dev. Together with the stored images that stays under 10.

Open it again by hand: `aws lambda delete-function-concurrency --function-name codeling-gate-live`. Raise `Cap` too, or it closes again.

## Tests

- `node --test aws/test/gate.test.mjs`: the gate and the limit, with a pretend AWS.
- `sh runner/test/lambda.sh`: the runner in AWS's own simulator. Needs Docker.

## Set up

`base.yaml` once, then `stack.yaml` for each site, both with CloudFormation. After that GitHub updates the code by itself (`.github/workflows/site.yml`) for each site that has `API_URL` set.
