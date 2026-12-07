# Project memory

## Product intent & audience

- Personal professional website/portfolio showcasing the owner's consulting/services work.
- Owner certified via the Harvard Data Science Initiative (Agentic AI specialty course); credibility and credentials are key content themes.
- Audience: prospective clients/employers evaluating expertise, especially around AI/consulting.
- Agentic AI has grown beyond a credential into a dedicated topic page: `/agentic-ai` presents the owner's agentic AI expertise, governance/trust framing, and path to work together.

## Brand personality & voice

- Established, cohesive brand the owner explicitly loves; professional and trustworthy, not generic.
- Voice should remain consistent with existing tone; credentials presented as meaningful trust signals, not boasts.
- Agentic AI messaging framed around governance, trust, and accountable autonomy (structure inspired by reference site, wording kept original).

## Visual design & UX direction

- Existing palette, typography, fonts, spacing, and layout language are locked — do not change them when adding content.
- Vite + React + Tailwind stack; design should be polished, production-worthy, and non-templated (per `.bolt/prompt`).
- Credentials row remains the pattern for credentials; new credentials slot into it with subtle highlights (e.g., soft teal accent).
- `/agentic-ai` page uses a focused editorial layout: strong intro, Harvard credential callout, governance/trust principles, a practical four-step approach, FAQ accordion, and contact CTA.
- Nav now includes the `/agentic-ai` link as a primary destination.

## Decisions, constraints & rationale

- Added a Harvard Data Science Initiative credential (Agentic AI specialty course) into the existing credentials row rather than a new section — keeps the beloved design intact.
- Built a dedicated `/agentic-ai` page modeled structurally on ai-success.org's landing page (promise → governance/trust foundation → operating method → FAQ) without adopting its visual style.
- Page content uses only claims supported by the current site and Harvard course context; owner will supply actual course materials for refinement.
- Explicit constraint from user: preserve current colors, fonts, branding, and design at all times.

## Open questions & assumptions

- Owner will provide specific course materials/framework; `/agentic-ai` page copy should be refined once received (placeholder/paraphrased language may need replacement).
- Whether the four-step approach and trust-model principles match the owner's actual course framework — unconfirmed until materials arrive.
- Assumed the teal accent used for the highlight is within the existing palette; confirm if the palette ever expands.