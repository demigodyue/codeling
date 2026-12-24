# How changes reach learners

```
feature/... ──> develop ──> test ──> release ──> main
```

| Branch | What it is for | What happens on a push |
| --- | --- | --- |
| `develop` | Daily work comes together here. | All checks, then the dev site |
| `test` | A version that people try out. | All checks, then the test site |
| `release` | The next version, only fixes. | All checks, then images tagged `next` |
| `main` | What learners use. | All checks, then the live site and images tagged `latest` and with the version |

1. Branch from `develop`, for example `feature/ruby-lessons`, and open a pull request into `develop`.
2. When `develop` is ready, open a pull request into `test`, then from `test` into `release`, and from `release` into `main`. CI refuses any other order.
3. Raise `version` in the root `package.json` before a release goes to `main`.
4. Something urgent: branch `hotfix/...` from `main`, open a pull request into `main`, and bring the fix back to `develop`.

## What CI checks

- **Frontend:** types, every lesson file, the build, known security problems.
- **Backend:** types, tests, known security problems.
- **Containers:** builds and starts them, tries to break out of the runner, runs the answer and example of every lesson with the real language, and walks through the site on a computer and a phone.

The files are `.github/workflows/ci.yml`, `deploy.yml`, `site.yml` and `release.yml`.

## The websites on AWS

`site.yml` builds the website and uploads it to AWS Amplify, only after all checks have passed. If a check fails, the address keeps the version it had.

| Site | Amplify app | Environment in that app |
| --- | --- | --- |
| dev | `codeling-dev` | `production` |
| test | `codeling` | `preview` |
| live | `codeling` | `production` |

It needs these variables on GitHub (Settings, Secrets and variables, Actions, Variables). Without `AWS_ROLE`, nothing is uploaded.

- `AWS_ROLE`: the role GitHub may use. There is no AWS password on GitHub.
- `AWS_REGION`: for example `ap-northeast-1`.
- `API_URL`, for each environment (dev, test, live): the address that runs code for the server languages. Until it is set, those languages can be read but not run, and the site says so.

## Settings on GitHub

- Settings, Rules: protect all four branches, ask for a pull request, and require the checks *Frontend*, *Backend* and *Containers and lessons*.
- After the first release: make the three `codeling-...` packages public, so everybody can download them.
