# 02 · SYX Architecture Mandatory Rules

## Critical rule
**The project must use the real SYX architecture in SASS.**

It is **not valid** to generate a visually similar output and solve it as a flat monolithic CSS file.

## Non-negotiable implementation requirement
The source of truth for styles must be:
- `.scss` partials
- modular SASS architecture
- layered SYX organization
- reusable design-system logic

The final compiled CSS may exist as a build artifact, but it must **not** be the authoring format.

## Explicit prohibition
The following is **not acceptable**:
- one large plain CSS file as the main styling solution
- page-specific styling without architectural integration
- ad hoc styling that bypasses SYX layers
- “using SYX visually” without respecting its source architecture

## Required architectural layers
The implementation must preserve a layered system similar to:

- **tokens**
- **foundations**
- **patterns / objects**
- **components**
- **themes**
- **utilities** (only where justified)

## SASS-first expectations
The project must:
- author styles in SASS
- organize styles in maintainable partials
- allow extension and refactor through SASS structure
- keep design tokens and semantic layers separated from component rules
- allow themes to be swapped without rewriting components

## Component integration rule
Any new component introduced for this project must be implemented as part of the SYX grammar, not as an isolated one-off block.

That means new styles should be integrated into the architecture as:
- token-driven
- semantically named
- themable
- reusable
- composable

## Expected philosophy
The project must demonstrate that SYX is:
- not just a visual skin
- not just a token list
- not just compiled CSS
- but a real **front-end architecture** capable of supporting a product ecosystem

## Validation statement
A solution is considered valid only if a reviewer can confirm:

1. The source styling system is written in **SASS partials**.
2. The styles are clearly organized by architectural layer.
3. Themes are driven through tokenized architecture.
4. Components are reusable and not page-bound hacks.
5. The compiled CSS is only an output artifact, not the design-system source.
