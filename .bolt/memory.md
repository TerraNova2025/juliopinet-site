# Project memory

## Product intent & audience

- Personal professional website/portfolio showcasing the owner's consulting/services work.
- Owner is certified via the Harvard Data Science Initiative (specialty course on agentic AI); credibility and credentials are key content themes.
- Audience: prospective clients/employers evaluating expertise, especially around AI/consulting.

## Brand personality & voice

- Established, cohesive brand the owner explicitly loves; professional and trustworthy, not generic.
- Voice should remain consistent with existing tone; credentials presented as meaningful trust signals, not boasts.

## Visual design & UX direction

- Existing palette, typography, fonts, spacing, and layout language are locked — do not change them when adding content.
- Vite + React + Tailwind stack; design should be polished, production-worthy, and non-templated (per `.bolt/prompt`).
- Credentials are displayed in a horizontal credentials row on the page; new credentials slot into that pattern.
- Pattern: subtle highlights (e.g., a soft teal accent) can spotlight featured credentials without disrupting the design.

## Decisions, constraints & rationale

- Added a Harvard Data Science Initiative credential for the Agentic AI specialty course into the existing credentials row rather than a new section — rationale: keeps the beloved design intact while surfacing a strong credibility marker.
- Reference site ai-success.org analyzed for structure only (agentic AI as credibility/service theme); its visual style was deliberately not adopted.
- Explicit constraint from user: preserve current colors, fonts, branding, and design at all times.

## Open questions & assumptions

- Whether "agentic AI" should later become a full service/case-study theme on the site (as on the reference site), not just a credential.
- How prominent the Harvard certification should be long-term (currently a highlighted row entry; a dedicated section is possible).
- Assumed the teal accent used for the highlight is within the existing palette; confirm if the palette ever expands.