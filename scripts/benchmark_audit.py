"""Measure local HTML analysis against a reproducible synthetic service page."""

import argparse
import statistics
import timeit

from open_seo import answerability_challenge, audit_html


PAGE_URL = "https://example.org/services/"


def make_page(cards: int) -> str:
    """Generate representative markup without external assets or input files."""
    sections = "".join(
        f"""<article id="service-{index}">
          <h2>Repair service {index}</h2>
          <p>We offer diagnostics, replacement parts, and scheduled repairs.</p>
          <p>Starting at ${49 + index} per service visit.</p>
          <img src="/images/service-{index}.webp" alt="Repair service {index}">
          <a href="/services/{index}">View repair service {index}</a>
        </article>"""
        for index in range(1, cards + 1)
    )
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Harbor Repairs | Service catalogue</title>
  <meta name="description" content="We provide repair services for local customers.">
  <link rel="canonical" href="{PAGE_URL}">
  <script type="application/ld+json">
    {{"@context":"https://schema.org","@type":"LocalBusiness","name":"Harbor Repairs",
      "address":{{"@type":"PostalAddress","addressLocality":"Harbor City"}}}}
  </script>
</head>
<body>
  <nav><a href="/">Home</a><a href="#services">Services</a></nav>
  <main id="services"><h1>Repair services</h1>{sections}</main>
  <footer><a href="mailto:repairs@example.org">Contact us</a></footer>
</body>
</html>"""


def positive_int(value: str) -> int:
    number = int(value)
    if number < 1:
        raise argparse.ArgumentTypeError("must be a positive integer")
    return number


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cards", type=positive_int, default=100)
    parser.add_argument("--repeats", type=positive_int, default=7)
    args = parser.parse_args()

    html = make_page(args.cards)
    print(f"Fixture: {args.cards} service cards, {len(html.encode('utf-8')):,} bytes")
    for analyze in (audit_html, answerability_challenge):
        analyze(html, PAGE_URL)  # Warm up separately for each operation.
        samples = timeit.repeat(
            lambda: analyze(html, PAGE_URL), repeat=args.repeats, number=1
        )
        print(
            f"{analyze.__name__}: median {statistics.median(samples) * 1_000:.2f} ms, "
            f"min {min(samples) * 1_000:.2f} ms ({len(samples)} samples)"
        )


if __name__ == "__main__":
    main()
