# demo-server

Two small MCP servers, one in Python and one in Node.js, that use
[`mcph-action`](https://github.com/mcp-harness-labs/mcph-action) the way your repository would. `mcph` works
with a server in any language: both have the same three tools (`get_order`, `list_orders` and
`cancel_order`), and one workflow checks them with a matrix. Open the sample pull requests to see what the
reports look like.

## Sample pull requests

They stay open on purpose. Each gets one report comment and one check run per server, such as
`mcph (python/mcph.yaml)`. The server that the pull request leaves alone reports no changes.

| Sample | Server | What changes | Expected report |
| :--- | :--- | :--- | :--- |
| [Compatible change](https://github.com/mcp-harness-labs/demo-server/pulls?q=is%3Apr+head%3Asample%2Fcompatible-change) | Python | A longer description and a new optional argument | ⚠️ Warnings, nothing breaking |
| [Breaking change](https://github.com/mcp-harness-labs/demo-server/pulls?q=is%3Apr+head%3Asample%2Fbreaking-change) | Node.js | A renamed argument and a removed tool | ❌ Breaking, the check fails |
| [New Doctor warning](https://github.com/mcp-harness-labs/demo-server/pulls?q=is%3Apr+head%3Asample%2Fdoctor-warning) | Python | A new tool whose name is not `snake_case` | ⚠️ One new Doctor warning |

A removed tool shows as an opaque ID: its name no longer exists on the runner that would replace it.

## What is here

| Path | What it is |
| :--- | :--- |
| [`python/`](python) | The server in [`server.py`](python/server.py), with the official Python SDK. |
| [`node/`](node) | The server in [`server.js`](node/server.js), with the official TypeScript SDK. |
| `*/mcph.yaml` | How `mcph` starts the server, and the checks it runs (`builtin:core`). |
| `*/traces/orders.jsonl` | A recorded session, checked on every run. It is not recorded again by the workflow. |
| [`.github/workflows/mcph.yml`](.github/workflows/mcph.yml) | Runs `mcph-action` for each server on pull requests and pushes to `main`. |

A push to `main` stores a baseline for each `mcph.yaml`. A pull request is compared with it. `mcph` runs on
the GitHub runner and only redacted telemetry is uploaded; see
[Privacy](https://github.com/mcp-harness-labs/mcph-action#privacy). `resolve-names: "true"` puts the real
names back into the comment and check run, on the runner.

## Use it in your repository

1. Copy the `mcph.yaml` of [Python](python/mcph.yaml) or [Node.js](node/mcph.yaml) and set `name`,
   `command` and `args` to those of your server.
2. Copy [`.github/workflows/mcph.yml`](.github/workflows/mcph.yml). Keep the setup steps your server needs,
   and remove `trace-glob` until you have a trace.
   - With one server, remove `strategy` and the `if` lines, set `config: mcph.yaml`, and adjust the paths.
   - With several in one repository, list their folders in `matrix.server`.
3. Create a project key and save it as a repository secret:

   ```bash
   openssl rand -hex 32 | gh secret set MCPH_REDACTION_KEY
   ```

4. Merge to `main` to record the baseline, then open a pull request.

All inputs are listed in the [action's README](https://github.com/mcp-harness-labs/mcph-action#inputs).

## Run it locally

For the Python server:

```bash
cd python
python -m venv .venv && . .venv/bin/activate
pip install mcph -r requirements.txt
mcph doctor run
mcph trace check traces/*.jsonl
```

For the Node.js server, with `mcph` installed:

```bash
cd node
npm ci
mcph doctor run
mcph trace check traces/*.jsonl
```

To record a trace again, with any MCP client, put
[`mcph proxy`](https://mcp-harness-labs.github.io/mcph/latest/) in front of the server:
`mcph proxy --target orders --trace-out traces/orders.jsonl`.
