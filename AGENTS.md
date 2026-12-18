# Agent Rules

## Git workflow

- Never push directly to `main`. Always create a feature branch and open a pull request.
- Branch names: `type/short-kebab-summary` (e.g. `ci/blacksmith-runners`, `fix/cache-revalidation`).
- PR titles use Conventional Commits and match the squash-merge subject, e.g. `ci: migrate Actions to Blacksmith runners (#123)`.
- Leave unrelated dirty files (e.g. a stray `pnpm-lock.yaml`) out of the commit.

## CI runners

- GitHub Actions jobs run on Blacksmith (`runs-on: blacksmith-2vcpu-ubuntu-2604`) unless a job explicitly needs another size.
- Blacksmith only supports GitHub **organizations**, not personal accounts.
