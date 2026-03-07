# 05 · Data Sources and Data Layer

## Main data principle
Use **public, legitimate, non-proprietary** data sources only.

The project must not depend on private, internal, or newsroom-controlled data.

## Preferred primary data source
### football-data.org
Use as the primary structured source for:
- competitions
- teams
- matches
- stages
- standings
- scorers (where available)
- date and status filtering

## Preferred secondary visual enrichment source
### TheSportsDB
Use optionally for:
- team badges
- logos
- visual assets
- artwork enrichment where appropriate

## Optional contextual source
### FIFA official context
Use only for:
- public tournament context
- host-country framing
- historical / organizational references

## Data-layer architecture requirement
UI components must **not** consume raw API responses directly.

Instead, introduce a normalization layer with responsibilities such as:
- fetching
- mapping
- normalizing
- transforming
- caching
- model shaping

## Recommended internal modules
- `providers/`
- `mappers/`
- `models/`
- `normalizers/`
- `cache/`

## Recommended domain models
- `Tournament`
- `Stage`
- `Team`
- `Match`
- `Standing`
- `ThemeMeta`
- `StorySection`

## Data presentation philosophy
The value of the project is not simply “calling an API”.
It is about:
- structuring data meaningfully
- transforming it into editorial modules
- preserving consistency across screens
- demonstrating product-level thinking

## Data quality rules
The data layer should:
- gracefully handle missing fields
- avoid hard crashes on partial data
- provide sensible fallbacks
- allow mock data where useful during development
- avoid tight coupling between external schemas and UI components

## Build note
API keys and tokens must be handled safely using environment variables and local configuration patterns appropriate to the chosen stack.
