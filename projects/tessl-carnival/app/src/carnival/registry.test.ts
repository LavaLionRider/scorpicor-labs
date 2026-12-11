import { describe, expect, it, vi } from 'vitest';
import type { CarnivalGame } from './game';
import { createRegistry } from './registry';

function sampleGame(id: string): CarnivalGame {
  return {
    id,
    name: `Game ${id}`,
    description: `An example game called ${id}.`,
    start: vi.fn(() => () => {}),
  };
}

describe('game registry', () => {
  it('can represent a carnival with no games yet', () => {
    const registry = createRegistry([]);
    expect(registry.all()).toEqual([]);
    expect(registry.get('missing')).toBeUndefined();
  });

  it('lists games in registration order and looks them up by ID', () => {
    const water = sampleGame('water-cannon');
    const rings = sampleGame('ring-toss');
    const registry = createRegistry([water, rings]);
    expect(registry.all()).toEqual([water, rings]);
    expect(registry.get('ring-toss')).toBe(rings);
    expect(registry.get('unknown')).toBeUndefined();
  });

  it('does not start a game while creating or reading the catalogue', () => {
    const game = sampleGame('water-cannon');
    const registry = createRegistry([game]);
    registry.all();
    registry.get(game.id);
    expect(game.start).not.toHaveBeenCalled();
  });

  it('rejects IDs that cannot be used as simple game addresses', () => {
    const invalidIds = [
      '',
      'Water-Cannon',
      'water cannon',
      '-water',
      'water-',
      'water--cannon',
      'water/cannon',
    ];
    for (const id of invalidIds) {
      expect(() => createRegistry([sampleGame(id)]), id).toThrow(/Invalid game ID/);
    }
    expect(createRegistry([sampleGame('game-2')]).get('game-2')?.id).toBe('game-2');
  });

  it('rejects two games with the same ID', () => {
    expect(() => createRegistry([sampleGame('ring-toss'), sampleGame('ring-toss')])).toThrow(
      /Duplicate game ID/,
    );
  });

  it('rejects empty names and descriptions', () => {
    for (const field of ['name', 'description'] as const) {
      for (const value of ['', '   ']) {
        const game = { ...sampleGame('water-cannon'), [field]: value };
        expect(() => createRegistry([game])).toThrow(/needs a name and description/);
      }
    }
  });

  it('keeps its entries when a caller changes a returned list', () => {
    const game = sampleGame('water-cannon');
    const registry = createRegistry([game]);
    const list = registry.all();
    list.pop();
    list.push(sampleGame('ring-toss'));
    expect(registry.all()).toEqual([game]);
    expect(registry.get('water-cannon')).toBe(game);
    expect(registry.get('ring-toss')).toBeUndefined();
  });
});
