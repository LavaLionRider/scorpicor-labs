# Investigation: Tessl Carnival

Date: 11 December 2026. Source snapshot:
[`fc4a926b97c0ef85564c15440b7faf9f0219d63c`](https://github.com/tesslio/tessl-carnival/tree/fc4a926b97c0ef85564c15440b7faf9f0219d63c).

These notes describe the original repository at that commit. Our rebuild's
progress is tracked separately in the project README and step walkthroughs.

## Purpose and boundaries

The repository is a small browser carnival and a starter for a workshop about
AI-assisted software development. These are two distinct layers:

| Layer | Responsibility |
| --- | --- |
| Browser application | Walk around a fairground, launch games and retain personal scores |
| Development workflow | Give coding agents project context, implement issues through PRs and propose maintenance work |

The application runs without Tessl. It uses TypeScript, Vite and Canvas 2D, with
Vitest for logic tests. There is no UI framework, application backend, shared
database or model inference in the game itself.

Only Water Cannon is playable in this snapshot. Empty booths are placeholders;
the ferris wheel, carousel and wandering visitors are scenery and simulation.

## Source map

```text
index.html                    Page shell; loads src/main.ts
src/main.ts                   Hash navigation and HTML overlays
src/style.css                 Page styling
src/share.ts                  Shareable URLs and social link generation
src/carnival/                 Game contract, registry, scores, prizes and theme
src/games/index.ts            Automatic module discovery
src/games/water-cannon/       Game implementation, tests and player instructions
src/midway/world.ts           Layout, projection, collision and pathfinding
src/midway/render.ts          Canvas drawing and scenery
src/midway/midway.ts          Input, camera, animation and screen lifecycle
src/midway/palette.ts         Scenery colours
skills/                       Agent instructions for project tasks
tessl-factory/                Sample maintenance skill plugin
workshop/                     Workshop walkthroughs
docs/                         Images and additional designs
.github/workflows/            CI and Pages deployment
AGENTS.md                     Rules for agents working on the original
```

## Navigation and lifecycle

[`src/main.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/main.ts)
selects a view from the URL fragment:

- `#/` opens the midway.
- `#/play/water-cannon` opens the registered game.
- Unknown game routes return to the midway.

Before switching views, the router calls the previous view's cleanup function.
Games receive a canvas through `start(canvas)` and return a function that cancels
animation and removes their listeners. The midway has a similar stop operation.
This prevents screens from continuing to run after the user leaves them.

The nearby booth card, game list, best-score text and back link are ordinary HTML.
The map and the games are drawn on canvases.

## Game contract and discovery

[`src/carnival/registry.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/carnival/registry.ts)
defines a game as an ID, name, description and start function. The registry checks
ID format and rejects duplicates, then supplies list and lookup operations.

[`src/games/index.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/games/index.ts)
uses Vite's eager `import.meta.glob` to discover `./*/game.ts` modules. Each must
have a default export whose ID matches its folder name. Modules are sorted by
path before registration. This is module discovery during Vite processing, not a
runtime service that downloads games.

The registry feeds both the page and map layout. Adding a valid game folder adds
a booth without editing a central registration list or the map code. That reduces
shared-file conflicts when several game changes are developed independently.

## Midway: world, controller and renderer

[`world.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/midway/world.ts)
contains browser-independent simulation functions. It builds tile arrays for
ground and obstacles, adds booths and scenery, and expands the avenue as the game
count grows. Tile coordinates are projected into an isometric view, using
`screenX = (x - y) * 16` and `screenY = (x + y) * 8`.

Keyboard movement checks whether a character can stand at the next position.
Click-to-walk uses A* over eight directions and prevents diagonal corner cutting.
Booth proximity is calculated from the distance to its rectangle. Visitors follow
paths between destinations; they do not use language models.

[`midway.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/midway/midway.ts)
connects browser events to those functions. Each animation frame updates input,
movement, visitors, nearby booths and the camera, then draws the scene. Leaving
the midway stops the loop, disconnects its resize observer and removes listeners.

[`render.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/midway/render.ts)
draws the scene with Canvas 2D primitives. It caches static ground on a separate
canvas. The controller sorts objects by depth, skips off-screen drawing and fades
scenery that obscures the player. It caps device-pixel density and can lower
rendering resolution after sustained slow frames. Decorative motion is partly
reduced for the browser's reduced-motion preference.

## Water Cannon

[`game.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/games/water-cannon/game.ts)
separates state updates from its browser adapter:

- `createState()` creates nine targets across three rails, 15 shots and zero score.
- `fire()` creates an upward-moving projectile and consumes one shot.
- `step()` moves objects, checks hits, awards points and ends the round.
- `scoreForHit()` awards 10 points per 60 pixels/second of speed, rounded up.
- `start()` handles pointer input, drawing, animation and cleanup.

The round ends when the tank is empty and no projectiles remain. The start adapter
records the score once per round. Clicking after game over resets the state.
Simulation time steps are capped to avoid huge movement after a background pause.

## Shared services

[`scores.ts`](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/carnival/scores.ts)
rounds finite non-negative scores, stores records per game and provides best/top
queries. Higher scores rank first, with earlier timestamps breaking ties. Storage
is local to the browser and site origin. Unavailable or unwritable local storage
falls back to in-memory storage. There is no online leaderboard.

`theme.ts` supplies shared colours, sizes, canvas fonts and CSS variables.
`prizes.ts` selects the highest qualifying prize threshold, but Water Cannon does
not use it. `share.ts` generates sharing links for public HTTPS pages and excludes
local development and Codespaces preview addresses.

## Agent workflow and deployment

The intended delivery loop is issue -> agent -> PR -> review/checks -> human merge
-> deployment. The repository provides instructions and examples for that loop;
it does not contain Tessl's orchestration engine.

- `AGENTS.md` describes the architecture and house rules.
- `skills/` covers adding games and preparing a fork/workshop.
- `tessl-factory/skills/` covers documentation drift, weak tests and repeated
  review mistakes. Those sample skills propose issues rather than fixing code.
- The starter has no `tessl.json`; factory configuration is external to this
  snapshot and belongs to the user's configured repository.
- `docs/jit-board-queue.md` is an advanced design to implement, not an installed
  queue workflow.
- CI installs dependencies, runs lint/format/type/test checks and builds.
- The Pages workflow builds and deploys `dist/` on main changes when Pages is
  enabled. Vite uses relative asset paths to support repository subpaths.

## Findings to learn from

1. **An advertised option is missing.** The Water Cannon README describes
   `?shots=25`, but the game never reads URL parameters and always uses 15 shots.
2. **A test assertion is too weak.** The test named "scores a fast target higher
   than a slow one" asserts `Math.max(fast, slow) >= slow`. That can pass even if
   fast targets score less. Our scoring tests should assert actual expected points.
3. **A written rule is not automatically enforced.** The agent guide requires
   theme colours, while Water Cannon draws shots with a hardcoded hex colour.

References: [player instructions](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/games/water-cannon/README.md),
[game tests](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/src/games/water-cannon/game.test.ts),
[agent guide](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/AGENTS.md).

## Evidence and limits

The initial investigation inspected core source, configuration, factory examples
and 41 test cases in seven test files. It did not run the original application or
execute its checks. Source inspection does not establish runtime correctness.
Validation of our implementation is recorded in the corresponding step notes.

The upstream repository is MIT-licensed. Preserve its copyright and permission
notice if upstream code or assets are reused later. No upstream art assets are
included in this initial rebuild.
