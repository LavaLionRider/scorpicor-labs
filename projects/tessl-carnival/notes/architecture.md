# Architecture

## Purpose

Build a browser carnival where players can discover games, play rounds and
retain their scores.

The rebuild will progress in small stages. Each stage should introduce a clear
responsibility that we can explain, implement and verify independently.

The original repository is a reference for behaviour. This document defines
the architecture of our implementation.

## Architectural Approach

We organise games by feature and separate game rules from browser integration.

Each game owns its state, rules and presentation. The application shell manages
navigation and game lifecycle. Platform services handle browser capabilities
such as persistent storage.

We will introduce folders and abstractions when their responsibilities become
necessary.

## Planned Source Structure

```text
app/
├── package.json
├── package-lock.json
├── tsconfig.json
└── src/
    ├── game.ts
    ├── app/
    │   ├── main.ts
    │   └── launcher.ts
    ├── games/
    │   └── <game-id>/
    │       ├── model.ts
    │       └── browser.ts
    └── platform/
        └── storage.ts
```

This is the intended direction. Files are created as we reach the relevant
implementation step.

## Responsibilities

### Application Shell

The application shell assembles the application.

It is responsible for:

- Initialising the browser application.
- Listing available games.
- Starting the selected game.
- Stopping the current game before switching views.
- Managing navigation and application-level interface elements.
- Connecting games to shared services where needed.

The shell does not implement individual game rules.

### Game Contract

`src/game.ts` defines the browser-facing contract between the shell and games.

Every game definition provides:

- A stable identifier.
- A display name.
- A short description.
- A `start` method that receives a canvas and returns a cleanup function.

The shell uses this contract to launch games without depending on their
internal implementation.

The contract includes browser types because it describes browser integration.
Pure game logic does not depend on it.

### Game Model

Each game's `model.ts` contains its rules and state transitions.

Examples include:

- Creating the initial state.
- Moving objects.
- Processing a player action.
- Detecting collisions.
- Calculating scores.
- Determining when a round ends.

Model functions operate on ordinary data. They receive values such as elapsed
time and player actions through arguments.

They do not access:

- The DOM or canvas.
- Browser event listeners.
- Browser storage.
- Animation APIs.
- Application navigation.

Time and randomness should be supplied explicitly when they affect game rules.
This makes behaviour easier to reproduce and test.

### Game Browser Adapter

Each game's `browser.ts` connects its model to the browser.

It is responsible for:

- Receiving and translating player input.
- Calling model functions.
- Drawing the current state.
- Scheduling animation frames.
- Reporting completed-round results through the agreed service boundary.
- Releasing resources when the game stops.

It translates browser events into game actions. Scoring rules and other game
decisions remain in the model.

### Platform Services

Platform services handle browser capabilities behind small interfaces.

Persistent storage is an example: a storage adapter reads and writes browser
data, while game rules remain independent of the storage mechanism.

Platform services do not know about individual games or application screens.
We will define their interfaces when the first consuming feature needs them.

## Dependency Rules

Dependencies follow these boundaries:

```text
Application shell
    ├── Game contract
    ├── Game browser adapters
    └── Platform services

Game browser adapter
    ├── Game contract
    ├── Its own game model
    └── Platform services, where needed

Game model
    └── Browser-independent logic

Platform services
    └── Browser APIs
```

The following rules apply:

1. Game models never import browser adapters or application-shell code.
2. Browser adapters may import their own models.
3. The shell interacts with running games through the game contract.
4. One game never imports another game's internal implementation.
5. Platform services never import individual games or application screens.
6. Shared code is extracted when multiple features have a concrete need for it.

Initially, these rules are enforced through code review. Automated import
restrictions can be introduced if the project grows enough to justify them.

## Game Lifecycle

The shell owns the active game's lifecycle.

When a player selects a game:

1. Stop the current game, if one is running.
2. Prepare its drawing surface.
3. Call the selected game's `start` method.
4. Retain the returned cleanup function.

When the player leaves:

1. Call the cleanup function.
2. Release the shell's reference to it.
3. Render the next view.

Cleanup must cancel pending animation frames, remove event listeners and release
any other resources created by the game.

Only one game should be active at a time.

## State Ownership

State belongs to the component responsible for it.

| State | Owner |
| --- | --- |
| Current view and selected game | Application shell |
| Targets, projectiles, round phase and current score | Game model |
| Canvas context, input listeners and animation handle | Game browser adapter |
| Stored score records | Score persistence service |

We will avoid a global state container until there is a demonstrated need for one.

## Initial Technology Choices

- **TypeScript** for application code and explicit contracts.
- **Canvas 2D** for game rendering.
- **HTML and CSS** for menus and surrounding interface elements.
- **npm** for project dependencies and scripts.
- **A browser bundler**, introduced when we build the browser launcher.

TypeScript checks the code without emitting JavaScript. The browser build tool
will handle transformation and bundling.

Dependency versions are recorded in the project's package file and lockfile.

## Verification

Verification follows the responsibility being implemented:

- Type checking verifies contracts and their usage.
- Model tests verify rules, calculations and state transitions.
- Service tests verify persistence behaviour and failure handling.
- Browser checks verify input, rendering, navigation and cleanup.

We add behavioural tests when executable behaviour exists. Type-only contracts
are checked by TypeScript.

Passing model tests does not establish that browser rendering or interaction
works correctly.

## Implementation Order

1. Define the architecture and configure TypeScript.
2. Define the game contract.
3. Build a minimal launcher to demonstrate game lifecycle.
4. Implement the first game's model.
5. Connect the model to browser input and rendering.
6. Introduce score persistence and shared visual settings.
7. Build the walkable carnival.
8. Add development automation as a separate concern.

We review each stage before starting the next.