# aayushinamdeo31.github.io

Personal engineering portfolio, technical writing space, and interactive system architecture workbench for **Aayushi Namdeo** — Software Development Engineer II.

## Highlights

- **Markdown-first Engineering Notes (`content/writing/`)**: Long-form case studies on ML pipeline builders, MCP servers, multi-agent LLM judges, Amazon Detail Page personalization, and Python security tooling.
- **Interactive ML Pipeline → IaC Studio**: Toggle pipeline nodes (`S3`, `Glue`, `SageMaker`, `Bedrock`, `Lambda`, `CloudWatch`) to inspect generated CloudFormation YAML, Airflow Python DAGs, and MCP prompt payloads.
- **Multi-Agent LLM Judge Simulator**: Step through annotator-agent to Claude-on-Bedrock judge traces alongside benchmark comparisons.
- **Command Palette (`⌘K` / `Ctrl+K`)**: Quick navigation, article search, theme switching, and built-in developer CLI shortcuts (`whoami`, `skills`, `impact`, `kitty`, `help`).
- **Zero build steps**: Plain HTML5, CSS custom properties (light & dark themes), and ES modules ready for GitHub Pages (`.nojekyll`).

## Local Preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## Adding a New Article

1. Add a Markdown file at `content/writing/your-post-slug.md`.
2. Register its metadata in `content/writing/index.json`.
3. Commit and push to `main`—GitHub Pages serves it automatically.
