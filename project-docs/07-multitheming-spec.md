# 07 · Multitheming Specification

## Goal
Use multitheming as a visible proof that SYX supports multiple visual identities **without rebuilding components or restructuring layouts**.

## Strategic value
The multitheming layer must communicate that SYX is capable of:
- event theming
- editorial theming
- immersive visual modes
- brand-like variation
- scalable token-driven visual adaptation

## Recommended themes

## 1. Editorial
### Intent
Neutral, clean, readable, premium, publication-friendly.

### Purpose
Acts as the base theme and architectural baseline.

## 2. Event
### Intent
More energetic and expressive, with stronger accents linked to the World Cup context.

### Purpose
Demonstrates event-specific theming without rebuilding the system.

## 3. Immersive / Dark
### Intent
Atmospheric, cinematic, compatible with richer storytelling and motion moments.

### Purpose
Demonstrates dark-mode robustness and immersive adaptability.

## What should change between themes
- semantic color tokens
- surfaces
- background layers
- borders
- shadows
- accent usage
- possibly density or radius nuance if the system supports it
- hero and editorial atmosphere

## What should NOT change between themes
- layout structure
- component semantics
- component naming
- compositional logic
- interaction hierarchy
- data model

## Required implementation logic
Themes should be driven by a clear token and semantic system, not by copy-pasting component styles.

## Theme-switcher requirement
The product should include a visible and elegant way to switch themes so the architectural value of multitheming is obvious.

## Validation criteria
A theme system is successful only if:
- the same components remain intact
- visual identity changes are meaningful
- no theme feels like a broken version of another
- readability and hierarchy remain strong in all themes
- implementation stays maintainable in SASS
