# demo-server

A small MCP server that uses [`mcph-action`](https://github.com/mcp-harness-labs/mcph-action) the way your
repository would. Open the sample pull requests to see what its reports look like.

## Sample pull requests

They stay open on purpose. Read the report comment and the `mcph (mcph.yaml)` check run on each.

| Sample | What changes | Expected report |
| :--- | :--- | :--- |
| [Compatible change](https://github.com/mcp-harness-labs/demo-server/pulls?q=is%3Apr+head%3Asample%2Fcompatible-change) | A longer description and a new optional argument | ⚠️ Warnings, nothing breaking |
| [Breaking change](https://github.com/mcp-harness-labs/demo-server/pulls?q=is%3Apr+head%3Asample%2Fbreaking-change) | A renamed argument and a removed tool | ❌ Breaking, the check fails |
| [New Doctor warning](https://github.com/mcp-harness-labs/demo-server/pulls?q=is%3Apr+head%3Asample%2Fdoctor-warning) | A new tool whose name is not `snake_case` | ⚠️ One new Doctor warning |

A removed tool shows as an opaque ID: its name no longer exists on the runner that would replace it.

## What is here

| File | What it is |
| :--- | :--- |
| [`server.py`](server.py) | A `stdio` server with three tools: `get_order`, `list_orders` and `cancel_order`. |
| [`mcph.yaml`](mcph.yaml) | How `mcph` starts the server, and the checks it runs (`builtin:core`). |
| [`.github/workflows/mcph.yml`](.github/workflows/mcph.yml) | Runs `mcph-action` on pull requests and pushes to `main`. |
| [`traces/orders.jsonl`](traces/orders.jsonl) | A recorded session, checked on every run. |

A push to `main` stores the baseline. A pull request is compared with it. `mcph` runs on the GitHub
runner and only redacted telemetry is uploaded; see
[Privacy](https://github.com/mcp-harness-labs/mcph-action#privacy). `resolve-names: "true"` puts the real
names back into the comment and check run, on the runner.

## Use it in your repository

1. Copy [`mcph.yaml`](mcph.yaml) and set `name`, `command` and `args` to those of your server.
2. Copy [`.github/workflows/mcph.yml`](.github/workflows/mcph.yml). Replace the `pip install` step with
   whatever your server needs to start, and remove `trace-glob` until you have a trace.
3. Create a project key and save it as a repository secret:

   ```bash
   openssl rand -hex 32 | gh secret set MCPH_REDACTION_KEY
   ```

4. Merge to `main` to record the baseline, then open a pull request.

All inputs are listed in the [action's README](https://github.com/mcp-harness-labs/mcph-action#inputs).

## Run it locally

```bash
python -m venv .venv && . .venv/bin/activate
pip install mcph -r requirements.txt
mcph doctor run
mcph trace check traces/*.jsonl
```

To record the trace again, with any MCP client, put
[`mcph proxy`](https://mcp-harness-labs.github.io/mcph/latest/) in front of the server:
`mcph proxy --target orders --trace-out traces/orders.jsonl`.
