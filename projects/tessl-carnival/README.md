# Tessl Carnival rebuild

We are studying how a small browser carnival is assembled, then implementing it
in small stages so each part can be understood before the next is added.

## Reference

- Original: https://github.com/tesslio/tessl-carnival
- Reviewed commit: [`fc4a926b97c0ef85564c15440b7faf9f0219d63c`](https://github.com/tesslio/tessl-carnival/tree/fc4a926b97c0ef85564c15440b7faf9f0219d63c)
- Investigation date: 11 December 2026
- Upstream licence: [MIT](https://github.com/tesslio/tessl-carnival/blob/fc4a926b97c0ef85564c15440b7faf9f0219d63c/LICENSE)

The project follows the linked carnival repository. Tessl's CLI is a separate
repository. Our implementation is being written incrementally here; the original
repository is not vendored, and no original art assets are included.

## Read in this order

1. [Investigation](notes/investigation.md): what the original does and how it works.
2. [Rebuild roadmap](notes/roadmap.md): the sequence and boundaries of our rebuild.
3. [Step 1 walkthrough](notes/step-01-contract-and-registry.md): the current code.

## Current state

Step 1 provides the game contract, game registry and tests. There is no browser
page or playable game yet. Nothing connects to Tessl, calls a model, deploys a
site or starts an automation.

Requires Node.js 24 or later. From this directory:

```sh
cd app
npm ci
npm run check
```

To watch tests while experimenting:

```sh
npm run test:watch
```

The next step is a simple browser launcher with two temporary game entries to
demonstrate navigation and cleanup before we write Water Cannon.
