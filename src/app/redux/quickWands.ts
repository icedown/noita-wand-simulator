import { Wand } from '../types';
import { defaultWand } from './presets';

export type QuickWand = {
  name: string;
  icon: string;
  /** Shown as the button tooltip; documents the wiki range each value came from. */
  tooltip: string;
  wand: Wand;
};

/**
 * The sim stores cast delay and recharge time in frames at 60 fps; the wiki lists
 * them in seconds. Wiki stats are given as ranges (per-wand stat variation) - the
 * highest value of each range is used here, as requested.
 */
const frames = (seconds: number) => Math.round(seconds * 60);

export const quickWands: QuickWand[] = [
  {
    name: 'Wand of Swiftness',
    icon: '/data/ui_gfx/wands/wand_good_1.png',
    tooltip:
      'Wand of Swiftness — 19 slots, 1 spell/cast, cast delay -0.33s, recharge 0.00-0.08s, mana 800-1000, charge 600-700, spread 0, speed 1.25 (max of range)',
    wand: {
      ...defaultWand,
      name: 'Wand of Swiftness',
      pic: '/data/ui_gfx/wands/wand_good_1.png',
      deck_capacity: 19,
      actions_per_round: 1,
      cast_delay: frames(-0.33),
      reload_time: frames(0.08),
      mana_max: 1000,
      mana_charge_speed: 700,
      spread: 0,
      speed: 1.25,
      shuffle_deck_when_empty: false,
    },
  },
  {
    name: 'Wand of Multitudes',
    icon: '/data/ui_gfx/wands/wand_good_3.png',
    tooltip:
      'Wand of Multitudes — 26 slots, 26 spells/cast, cast delay 0.08-0.17s, recharge 0.40-0.63s, mana 1200-1500, charge 300-500, spread 3-8, speed 1.5 (max of range)',
    wand: {
      ...defaultWand,
      name: 'Wand of Multitudes',
      pic: '/data/ui_gfx/wands/wand_good_3.png',
      deck_capacity: 26,
      actions_per_round: 26,
      cast_delay: frames(0.17),
      reload_time: frames(0.63),
      mana_max: 1500,
      mana_charge_speed: 500,
      spread: 8,
      speed: 1.5,
      shuffle_deck_when_empty: false,
    },
  },
];
