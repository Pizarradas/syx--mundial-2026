# 08 · File Structure and Deliverables

## Goal
The project must be delivered with a structure that clearly separates the **SYX SASS architecture** from the application layer and from the data layer.

## Recommended project structure
```txt
project-root/
  src/
    app/
      home/
      tournament/
      team/
      compare/
      match/
      architecture/
    components/
      ui/
      editorial/
      tournament/
      compare/
      shared/
    data/
      providers/
      mappers/
      models/
      cache/
      mock/
    storytelling/
      gsap/
      scroll/
      three/
    styles/
      tokens/
      foundations/
      patterns/
      components/
      themes/
      utilities/
      main.scss
```

## Styling structure rule
The `styles/` directory must be authored in SASS and reflect the real SYX architecture.

## Required deliverables
At minimum, deliver:
- project source code
- real SASS structure
- theme implementation
- data layer organization
- all main screens for MVP
- README
- local setup instructions
- note explaining how SYX is applied

## Deliverable quality expectations
The output should be:
- understandable
- maintainable
- modular
- scalable
- testable locally

## Explicit reminder
Do not collapse the styling solution into a flat CSS-only implementation.
The project must preserve the **authoring logic of SYX in SASS**.
