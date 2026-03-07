# 09 · Build Rules and Local Development

## Local-first requirement
The project must be runnable and testable locally from a standard development environment.

## Expected local workflow
The implementation should support:
- dependency installation
- development server execution
- environment variable configuration for public APIs
- production build generation

## Minimum deliverable expectations
Document clearly:
- installation steps
- development command
- build command
- where API keys or tokens go
- how to switch themes in local testing

## Recommended local environment qualities
- straightforward setup
- no hidden manual steps
- no opaque build assumptions
- no requirement for remote deployment just to test the project

## Build philosophy
The development flow should feel modern but not overcomplicated.
The stack must support:
- local iteration
- SASS compilation
- component testing
- animation testing
- data fetch testing with public APIs

## Performance / practicality note
If motion or 3D is implemented, it should remain testable locally without requiring a complex production-only setup.

## Validation checklist
A local tester should be able to:
1. install dependencies
2. run the project
3. view the main screens
4. verify the theme switcher
5. confirm data is loading or mocked correctly
6. inspect that SASS-based architecture exists in source form
