/** The card designs PhotoStory.astro can draw over a photo. */
export type StoryKind =
  | 'scorecard' | 'rent' | 'repair' | 'leasing' | 'statement'
  | 'collection' | 'screening' | 'rents' | 'reviews' | 'areas' | 'custom';

/**
 * A page-built card (Andrew, 2026-12-16), for pages whose story is not one of
 * the fixed designs. Build every string from src/data, never type a number.
 *  - checklist: rows that tick in one by one
 *  - steps:     numbered steps joined by a line
 *  - stat:      one big figure, optional bar (0 to 100) underneath
 *  - compare:   two or three horizontal bars; mark ours with `accent`
 */
export interface CustomStory {
  type: 'checklist' | 'steps' | 'stat' | 'compare' | 'list' | 'rows';
  head: string;
  /** checklist (ticks: things done or checked), steps (a sequence), list (plain bullets). */
  items?: string[];
  /** rows: label on the left, value on the right (prices, contact details). */
  rows?: { label: string; value: string }[];
  stat?: { value: string; label: string; bar?: number };
  bars?: { label: string; value: number; display: string; accent?: boolean }[];
  note?: string;
  /** Optional red conclusion strip across the bottom of the card. Only when it adds a fact. */
  footer?: string;
}

/** Where the card sits and how the photo is framed, so the card never hides the subject. */
export interface StoryPlacement {
  /** Card hangs off this side of the photo. Default right. */
  side?: 'right' | 'left';
  /** Mirror the photo left to right. */
  flip?: boolean;
  /** CSS object-position for the crop, e.g. '30% 50%'. Default center. */
  focus?: string;
  /** Card sits under the photo, overlapping only its bottom edge (group photos). */
  below?: boolean;
  /** Photo frame aspect classes, e.g. 'aspect-[16/9]'. Default 4:3, 5:4 on desktop. */
  aspect?: string;
}
