# Agent rules

## Shipping

- Change rules and code through a pull request. Bump `version` in `package.json` when apps should pick the change up: a merge to `main` with a new version tags it `v<version>`, and apps install that tag.
- Merge your own pull requests yourself once CI is green on the current head and there is no conflict (squash merge). Kir does not merge agent PRs by hand, so never leave one waiting for him or ask him to merge it.
- After the tag appears, move the apps that use kir-lint to it when that is part of the task.
- Make reversible changes yourself without asking. When a decision is needed, follow established best practices and choose, and end the task with a list of the decisions you made.

## Access to External Services

- Before looking for how to reach a third-party service or external resource (GitHub, npm, CI, Cloudflare, Vercel, and the like), read [`docs/ACCESS.md` in yki-study](https://github.com/Re11oy/yki-study/blob/main/docs/ACCESS.md), the shared access registry for Kir's projects.
- Whenever you hit an access problem and fix it, record the IDs, references, and the working access method there (never secret values), committed straight to yki-study `main`.
