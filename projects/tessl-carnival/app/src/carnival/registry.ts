import type { CarnivalGame } from './game';

export interface GameRegistry {
  all(): CarnivalGame[];
  get(id: string): CarnivalGame | undefined;
}

const GAME_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Build a catalogue without starting any of its games. */
export function createRegistry(games: readonly CarnivalGame[]): GameRegistry {
  const entries = new Map<string, CarnivalGame>();

  for (const game of games) {
    if (!GAME_ID.test(game.id)) {
      throw new Error(`Invalid game ID "${game.id}": use lowercase words separated by hyphens.`);
    }
    if (entries.has(game.id)) {
      throw new Error(`Duplicate game ID "${game.id}".`);
    }
    if (!game.name.trim() || !game.description.trim()) {
      throw new Error(`Game "${game.id}" needs a name and description.`);
    }
    entries.set(game.id, game);
  }

  return {
    all: () => Array.from(entries.values()),
    get: (id) => entries.get(id),
  };
}
