# Security policy

This is an experimental technical SEO library, not a hardened multi-tenant service. Use the latest reviewed release or main commit; there is no guaranteed support window or response SLA.

## Reporting vulnerabilities

Use the repository's Security tab and private vulnerability reporting if available. If unavailable, contact the maintainer privately through a contact method listed on their GitHub profile, or ask for a private reporting channel in a public issue without including exploit details. Never disclose credentials, customer data or exploit instructions in public issues.

Include affected version, a minimal reproduction using local or authorized fixtures, potential impact and suggested remediation if known. Coordinate disclosure with maintainers.

## Safety boundaries

Network functions are restricted to bounded public HTTPS crawling but are not safe as unrestricted public endpoints. DNS rebinding remains a known limitation. Preserve robots policies, same-origin restrictions, request budgets and redirect protections. Use mock transport in tests. External model calls must remain explicit opt-in; never log API keys.
