# 06 · Storytelling, Motion, and 3D Guidelines

## Core principle
Motion and 3D are **supporting layers**, not the architectural core.

The project should use storytelling techniques to enrich the editorial experience, but **SYX must remain the structural foundation**.

## Motion rule
Use GSAP and related plugins to enhance:
- section reveals
- transitions
- timeline progression
- parallax or depth cues
- stage-based storytelling
- selective emphasis on key content

## Motion must NOT
- replace layout logic
- define spacing architecture
- become a substitute for design-system structure
- create chaos or visual overload
- make the product feel like a tech demo instead of a coherent experience

## Layout ownership rule
The layout, rhythm, and base structure must be defined by **SYX components, patterns, and SASS architecture**.
GSAP only animates those structured elements.

## Three.js guidance
Three.js is allowed and encouraged only as a **premium accent layer**, for example:
- a hero scene
- a world/host map motif
- chapter transitions
- a controlled atmospheric module

Three.js must **not** become the primary UI framework.

## Safe implementation approach
Recommended sequence:
1. Build the product structure first.
2. Ensure screens work statically and responsively.
3. Apply motion to existing components.
4. Add one focused Three.js experience only if it adds value.

## Storytelling patterns to consider
- scroll-led narrative reveals
- section-to-section transition states
- pinned editorial chapters
- modular timeline sequences
- comparative storytelling blocks
- thematic opening/closing moments

## Avoid
- animation everywhere
- excessive motion in data-dense areas
- 3D scenes that compete with readability
- motion that breaks performance or local testing

## Success criterion
A viewer should feel:
- the product is polished
- the storytelling is intentional
- the motion supports comprehension
- the system remains clear and maintainable
