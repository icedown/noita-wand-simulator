import { quickWands } from '../quickWands';
import { defaultWand } from '../presets';
import { setWand, wandSlice } from '../wandSlice';

const byName = (name: string) => {
  const found = quickWands.find((w) => w.name === name);
  if (!found) {
    throw new Error(`missing quick wand: ${name}`);
  }
  return found;
};

describe('quickWands', () => {
  it('exposes the two tower wands', () => {
    expect(quickWands.map((w) => w.name)).toEqual([
      'Wand of Swiftness',
      'Wand of Multitudes',
    ]);
  });

  it('converts wiki seconds to frames and keeps the maximum of each range', () => {
    const swiftness = byName('Wand of Swiftness').wand;

    expect(swiftness.cast_delay).toBe(-20); // -0.33s
    expect(swiftness.reload_time).toBe(5); // max 0.08s
    expect(swiftness.mana_max).toBe(1000); // max of 800-1000
    expect(swiftness.mana_charge_speed).toBe(700); // max of 600-700
    expect(swiftness.deck_capacity).toBe(19);
    expect(swiftness.actions_per_round).toBe(1);
    expect(swiftness.spread).toBe(0);
    expect(swiftness.speed).toBe(1.25);
    expect(swiftness.shuffle_deck_when_empty).toBe(false);

    const multitudes = byName('Wand of Multitudes').wand;

    expect(multitudes.cast_delay).toBe(10); // max 0.17s
    expect(multitudes.reload_time).toBe(38); // max 0.63s
    expect(multitudes.mana_max).toBe(1500); // max of 1200-1500
    expect(multitudes.mana_charge_speed).toBe(500); // max of 300-500
    expect(multitudes.deck_capacity).toBe(26);
    expect(multitudes.actions_per_round).toBe(26);
    expect(multitudes.spread).toBe(8); // max of 3-8
    expect(multitudes.speed).toBe(1.5);
  });

  it('carries a name and sprite for each wand', () => {
    for (const quickWand of quickWands) {
      expect(quickWand.wand.name).toBe(quickWand.name);
      expect(quickWand.icon).toMatch(/^\/data\/ui_gfx\/wands\/wand_good_\d\.png$/);
      expect(quickWand.wand.pic).toBe(quickWand.icon);
      expect(quickWand.tooltip.length).toBeGreaterThan(20);
    }
  });
});

describe('quick wand buttons', () => {
  const initial = wandSlice.reducer(undefined, { type: '@@INIT' });

  it('applying a quick wand empties the deck to the new capacity', () => {
    const withSpells = {
      ...initial,
      spells: ['METEOR', 'METEOR', 'METEOR'],
    };

    const next = wandSlice.reducer(
      withSpells,
      setWand({ wand: { ...byName('Wand of Multitudes').wand }, spells: [] }),
    );

    expect(next.wand.deck_capacity).toBe(26);
    expect(next.spells).toHaveLength(26);
    expect(next.spells.every((spell) => spell === null)).toBe(true);
  });

  it('reset restores the default wand stats and clears the deck', () => {
    const withSpells = {
      ...initial,
      spells: ['METEOR', 'METEOR', 'METEOR'],
    };

    const next = wandSlice.reducer(
      withSpells,
      setWand({ wand: { ...defaultWand }, spells: [] }),
    );

    expect(next.wand).toEqual(defaultWand);
    expect(next.spells).toHaveLength(defaultWand.deck_capacity);
    expect(next.spells.every((spell) => spell === null)).toBe(true);
  });

  it('the default wand is the documented sim default', () => {
    expect(defaultWand).toMatchObject({
      actions_per_round: 1,
      deck_capacity: 26,
      reload_time: 0,
      shuffle_deck_when_empty: false,
      cast_delay: 0,
      mana_charge_speed: 20000,
      mana_max: 20000,
      spread: 0,
      speed: 1,
    });
  });
});
