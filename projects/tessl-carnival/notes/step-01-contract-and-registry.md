# Step 1: the game contract and registry

## Goal

Define what every game must provide and give the application one place to list
games or find one by ID. This step has no HTML, drawing or playable game yet.

Read these files in order:

1. [`game.ts`](../app/src/carnival/game.ts): the shared contract.
2. [`registry.ts`](../app/src/carnival/registry.ts): storage and lookup.
3. [`registry.test.ts`](../app/src/carnival/registry.test.ts): examples of behaviour.

## The contract

`CarnivalGame` describes a game object. Its `id` is a stable address such as
`water-cannon`; its name and description are display text.

`start(canvas)` receives the drawing surface that the launcher will own. Its
return value is a function with no arguments and no return value: the game's
cleanup operation. The alias `StopGame` gives that function type a readable name.

Later, the shell will use it like this:

```ts
const stopGame = game.start(canvas);
// When the player leaves this game:
stopGame();
```

An interface is a TypeScript check, not a runtime object. The browser will not
receive a `CarnivalGame` class or automatically enforce the interface. Runtime
registry checks cover the semantic rules that ordinary string types cannot
express, such as unique IDs and non-empty labels.

## The registry

`createRegistry(games)` validates the supplied entries and places them in a
JavaScript `Map`. A map associates a key (the game ID) with a value (the game).

The returned object has two operations:

- `all()` returns the games in registration order.
- `get(id)` returns a matching game, or `undefined` when no match exists.

The registry is a catalogue. Creating it does not call `start`, allocate a canvas
or run an animation. That allows tests and future menus to inspect games safely.

The accepted ID format is lowercase words or numbers separated by single hyphens.
Duplicate IDs would make navigation ambiguous, so construction fails immediately.
Empty or whitespace-only display text also fails. We check text without rewriting
it; a non-empty label is retained as the caller supplied it.

`all()` returns a fresh array. Removing an item from that array cannot remove the
entry from the registry. The game objects themselves are shared references; this
is not a deep clone or an immutable object system.

## How to run it

From `projects/tessl-carnival/app`:

```sh
npm ci
npm run check
```

`check` runs TypeScript first and then Vitest. TypeScript checks shapes and usage;
the tests execute the registry and check its behaviour. Vitest runs in Node, so
the tests do not create a real canvas. The canvas type comes from TypeScript's DOM
definitions, which does not require an actual browser when the tests run.

The tests exercise empty registries, ordering and lookup, invalid IDs, duplicate
IDs, empty labels, isolated list arrays and the rule that registration never starts
a game. They are wiring/logic evidence, not browser or gameplay evidence.

## Try changing something

Run `npm run test:watch`. In the registry test, change the second sample game's ID
to match the first. The normal registration example should fail because two games
cannot own the same address. Restore the unique ID to make it pass again.

Then remove the copy created by `all()` and return a shared list instead. The test
that changes a returned array should catch the resulting leak. Restore the copy.

Before moving on, be able to explain why the registry does not call `start`, why
`get` can return `undefined`, and why every running game must supply cleanup.

## Validation record

On 11 December 2026, `npm run check` passed on Windows with Node.js 24.13.0
and npm 11.6.2: TypeScript checking passed and all seven registry tests passed.
Dependencies are pinned in the app's package file and lockfile (TypeScript 7.0.2,
Vitest 5.1.2 and Node type definitions 24.19.5).

This is validation of the registry only. No browser or gameplay exists yet.
The original application's tests were not run as part of this step.

## Next step

Use this catalogue from a minimal browser page. The launcher will create a canvas,
start an entry and call its cleanup before starting another. Temporary entries
will demonstrate that lifecycle before we add game rules.
