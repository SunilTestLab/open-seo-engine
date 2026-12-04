# Open SEO Engine roadmap

The goal is a reusable, dependency-light SEO toolkit, not a ranking predictor or unrestricted public crawler. Priorities below are proposals, not release promises. See [issues](https://github.com/SunilTestLab/open-seo-engine/issues) for scoped tasks; discuss before implementing a large item.

| Milestone | Proposed work |
| --- | --- |
| 0.6: reliable static analysis | Null-safe HTML attributes; duplicate metadata; URL scheme handling; heading structure; canonical resolution; robots directive tokens; social metadata; hreflang validation; JSON-LD shape diagnostics; local fixtures |
| 0.7: responsible crawling | URL normalization; request budgets; robots status policy; pacing; sitemap index quotas; duplicate link handling; crawl stop reasons; checkpoints; link graph; DNS-pinned transport design |
| 0.8: reports and tooling | CSV formula protection; report schema versioning; safe offline HTML reports; finding filters; severity thresholds; CLI validation; version flag; sample reports; CI integration; accessibility checks |
| 0.9: evidence-based answerability | Inline text evidence; organization schema disambiguation; contact normalization; multilingual fixtures; explicit pricing evidence; evidence provenance; missing versus not applicable; deterministic comparison |
| 1.0 readiness | Stable public API; migration guide; reproducible packaging; verified PyPI release; release notes; integration examples; security review; accessibility of documentation; benchmark suite; governance review |

## Prioritization

Safety and reproducible correctness come before feature breadth. Preserve existing report fields unless a migration is documented. New network functionality requires a threat-model discussion. Do not add paid API calls by default, claim search-engine ranking effects, or use scraped personal data. External integrations should remain optional.

## Community

New contributors can start with a labeled issue and local fixtures; see [CONTRIBUTING.md](CONTRIBUTING.md). Contributors are credited through GitHub history and release notes when available. No fabricated adoption metrics or contribution padding.
