# Rebuild roadmap

We will build one understandable slice at a time. The original is a reference for
behaviour and architectural ideas; we do not need to reproduce all its scenery or
workshop integrations to learn the core design.

| Step | Deliverable | What it teaches | Completion check |
| --- | --- | --- | --- |
| 1 (current) | Game contract and registry | Interfaces, lookup and validation | Registry tests and TypeScript pass |
| 2 | Simple browser launcher | HTML, canvas, navigation and cleanup | Switch between two temporary entries without leftover listeners or animation |
| 3 | Water Cannon simulation | State, time, projectiles, hits and scoring | Deterministic tests for exact scores and round endings |
| 4 | Playable Water Cannon | Pointer input, drawing and animation | A full playable round and clean return to the launcher |
| 5 | Shared theme and score storage | Shared services, injected storage and persistence | Scores survive reload; blocked storage does not break rounds |
| 6 | Walkable midway | Tiles, projection, collisions and pathfinding | Every booth is reachable; obstacles block movement |
| 7 | Richer fairground rendering | Camera, draw order, caching and frame budget | Browser verification at different viewport sizes |
| 8 | Development workflow | CI, project instructions and optional agent loops | Checks run against this app; external automation only when explicitly requested |

## Decisions so far

- Keep projects independent under `projects/<name>/app`; no root npm workspace yet.
- Keep this application's core in TypeScript. Introduce Vite with the browser
  launcher, and use Vitest now for logic tests.
- Begin with explicit game registration. Add automatic discovery only when we
  have several games and can explain its tradeoffs.
- Retain the `start(canvas) -> cleanup` lifecycle contract. It is the boundary
  between the application shell and each game.
- Keep the domain logic runnable without a browser.
- Keep all agent automation optional and separate from gameplay.

Each step gets its own walkthrough describing the code, choices, validation and a
small experiment. Stop after the current step so there is room to discuss it.
