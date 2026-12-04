# Contributing to Open SEO Engine

We welcome independent contributors of all experience levels. Useful contributions include bug fixes, reproducible tests, accessibility improvements, documentation and integrations. The project is MIT licensed and the core has no third-party runtime dependencies.

## Find a task

Browse [good first issues](https://github.com/SunilTestLab/open-seo-engine/labels/good%20first%20issue) or [all open issues](https://github.com/SunilTestLab/open-seo-engine/issues). Comment with your proposed approach before starting larger changes; coordinate if another person is already working on a task. See [ROADMAP.md](ROADMAP.md) for scope.

## Local setup

Requires Python 3.10 or later and Git. Fork the repository on GitHub, then run:

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/open-seo-engine.git
cd open-seo-engine
python -m venv .venv
# Linux/macOS: source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install -e .
python -m unittest discover -s tests -v
git switch -c fix/short-description
```

The package lives in `src/open_seo/`; tests live in `tests/`. Use local HTML fixtures or injected fetchers for tests, not live websites or paid APIs. Never commit keys, customer data or private code.

## Submit a pull request

1. Make a focused change and add regression tests when relevant.
2. Run the full test command above and note the result.
3. Commit, push to your fork and open a PR against this repository's main branch.
4. Link the relevant issue using "Fixes #number" when fully resolved.
5. Describe behavior before/after, limitations and any compatibility changes.
6. Respond to review feedback; maintainers merge based on correctness, usefulness and safety.

PRs must be work you have permission to license under MIT. You are responsible for understanding and testing any AI-assisted work. No copied proprietary code, fake contributions, duplicate trivial PRs or automated engagement. Contributions are voluntary and recognition is based on actual work, not account counts. GitHub's contributor history records accepted changes.

## Security and conduct

See [SECURITY.md](SECURITY.md) for private vulnerability reporting and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community expectations. Do not test against systems without authorization. Do not expose the current crawler as an unrestricted public URL-fetching service.
