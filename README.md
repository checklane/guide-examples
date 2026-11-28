# GitHub Actions guide examples

Each file in [.github/workflows](.github/workflows) is a standalone example that uses the fixtures in this repository. To run one, enable Actions and give the repository access to a Checklane Linux runner with the `checklane-2vcpu` label. The runner comparison also offers GitHub's `ubuntu-latest`.

For a manual run, the workflow must already exist on the default branch. Choose **Actions → the workflow → Run workflow**, and select a trusted branch. Four workflows also run on pull requests from branches in the same repository. Use a repository whose contributors you trust, keep fork runs subject to approval, and don't give jobs secrets. Each workflow grants only `contents: read` and checkout disables persisted credentials.

| Example | What to check |
| --- | --- |
| [Parallel Go checks](.github/workflows/speed-up-github-actions.yml) | The vet and test jobs have no dependency on one another. Compare their start times in the run. |
| [Short-lived test results](.github/workflows/reduce-github-actions-bill.yml) | Download the test-results artifact and inspect its JSON lines. The workflow requests three days of retention for new uploads. |
| [Runner baseline](.github/workflows/github-hosted-runner-alternatives.yml) | Dispatch twice from the same unmodified branch. Select one runner each time and confirm both runs show the same commit before comparing job times. This fixture checks the setup; benchmark a representative workload before choosing a runner. |
| [Cancel superseded PR tests](.github/workflows/github-actions-pull-request-costs.yml) | Push another commit to the same pull request while its first run is active. Check that the first run is cancelled and the second completes. A manual run alone doesn't demonstrate cancellation. |
| [Reuse the pnpm store](.github/workflows/github-actions-pnpm-cache.yml) | Dispatch twice on the same branch and lockfile. Look for a saved store after a cache miss and a cache restore in the next run. Both installs still use the frozen lockfile. |

## Local checks

Use Go 1.27.2, Node 24.22.3, pnpm 12.11.2 and actionlint 1.7.12:

```sh
go vet ./...
go test -count=1 ./...
pnpm install --frozen-lockfile
pnpm test
actionlint -config-file .github/actionlint.yaml .github/workflows/*.yml
```

## Action pins

Each workflow pins the commit behind a release tag. The inline version comment makes the pin readable; a moved tag cannot change the code a workflow runs. The release READMEs checked on 2026-11-28 document the inputs used here:

- [checkout v7.0.1](https://github.com/actions/checkout/blob/v7.0.1/README.md): read a revision without keeping its credentials.
- [setup-go v7.1.0](https://github.com/actions/setup-go/blob/v7.1.0/README.md): read the exact Go version from go.mod. The fixture has no external Go modules, so caching is off.
- [upload-artifact v7.0.2](https://github.com/actions/upload-artifact/blob/v7.0.2/README.md): set the retention period on each upload.
- [pnpm/action-setup v6.1.1](https://github.com/pnpm/action-setup/blob/v6.1.1/README.md): install the pnpm 12 release in package.json before setup-node resolves its store path.
- [setup-node v7.1.0](https://github.com/actions/setup-node/blob/v7.1.0/README.md): cache the pnpm store using pnpm-lock.yaml.

GitHub documents [manual dispatch](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow), [concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency) and [cache scope](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching).
