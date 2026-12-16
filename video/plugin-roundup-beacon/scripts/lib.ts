import { resolve } from "node:path";

// The payoff intro's deck: the topic's own icon and colours (never the Firecrawl logo), a count and three result cards.
// icon: an .svg/.png file in the video folder, inlined as a data URI (the page loads nothing from outside).
export type Intro = { icon: string; accent: string; soft: string; ink: string; pill?: string; count: number; label: string; cards: Array<[string, string, string]> };

// The custom variant's intro, drawn by `motion.ts hook` and timed from hook-words.json (Fish speech_to_text of v0).
// Shown words are matched in order to the spoken ones ("5" matches "five"; up to two spoken words may go unshown).
// burst: words slam in, a highlighter hits `mark`, emoji app tiles explode and shrink to five on the bar.
// desk: line 1 types out, line 2 slams in with `mark` coloured, a stack of cards is dealt and the first is stamped,
//   the remaining lines rise in, five tiles drop and the bar sweeps in.
// ledger: a crowd of dots on lines 1-2, most fading and a few lighting up; lines 3-4 with the logo over a ledger card
//   whose rows count up and whose revenue line draws on `mark`; then as desk.
// receipt: lines 1-3 slam in as a receipt prints at full price and `mark`'s line is struck through; lines 4-5 with the logo
//   while every price is struck, the deal prices pop in, the total counts down and a SAVED stamp lands; then as desk.
// clip: over an AI video clip (cfg.hook.clip, placed under the graphic): lines up to `split` (default 2) pop in as white
//   caption pills, the rest replace them with the logo, `mark` takes the accent; on the bar a solid panel wipes up, then as desk.
// terminal: lines up to `split` (default 2) slam in, the harness logo before its first word, while a terminal prints
//   `/plugin install` rows (the five `keep` rows redacted); the rest replace them, and on `mark` every other row is
//   struck red and collapses, leaving the five; then the tiles drop and the bar sweeps in.
// All end on the regular "?" slot row. The harness logo (cfg.hookLogo) sits before the first shown harness name.
export type Hook = {
  style: "burst" | "desk" | "ledger" | "receipt" | "clip" | "terminal";
  lines: string[];
  bar: string;
  mark: string;
  accent: string;
  // burst: the highlighter (default #ffe14d); desk: underline, stamp and every other tile (default #14b8a6).
  second?: string;
  // Emoji: burst 30 (the 4th, 12th, 18th, 23rd and 29th stay), desk 5 hinting at the tools in scene order.
  tiles?: string[];
  // desk: [name, detail, avatar colour]; the first is kept and stamped, the others are flicked away.
  cards?: Array<[string, string, string]>;
  stamp?: string;
  // ledger: the card's title, period and rows of [label, amount, prefix such as "+$"]; a negative amount shows red.
  ledger?: { title: string; period: string; rows: Array<[string, number, string]> };
  // receipt: the store line, a date line and rows of [item, full price, deal price] in whole dollars; `stamp` defaults to "SAVED $<difference>".
  receipt?: { store: string; date: string; rows: Array<[string, number, number]> };
  // clip: the intro video file in the folder, and where its caption lines change over.
  clip?: string;
  split?: number;
  // terminal: the window title, the plugin names it installs and the indices of the five kept (redacted) ones; `visible` rows show at once (default 9).
  terminal?: { title: string; rows: string[]; keep: number[]; visible?: number };
};

export type Tool ={ chip: string; prompt: string; win: string };

// What the Firecrawl scene says and shows for this video's audience; each part falls back to the people/emails/jobs default.
// `live`: the spoken "Live data on <live>, and much more." `rows`: three use-case rows of [title, subtitle, three icon files];
// `wall`: eight icon files for the provider wall; `locks`: six data-source names on the padlock graphic.
export type Fc = { live?: string; rows?: Array<[string, string, string[]]>; wall?: string[]; locks?: string[] };

export type Cfg = {
  fcPos: number;
  hookRadius?: number;
  css?: string;
  L: string[];
  NAMES: string[];
  harness: string;
  hookLogo: string;
  noun: string;
  barW?: number;
  fcPrompt: string;
  subs: string[];
  tools: Tool[];
  say?: Record<string, string>;
  // "payoff": the hook opens on a 3D deck of result cards (`intro`, drawn by motion.ts) instead of the "?" tiles.
  // "custom": the whole hook is a hand-made motion graphic over a blank page; none of the standard hook layers are built.
  variant?: "control" | "payoff" | "custom";
  // The spoken (and shown) hook, replacing "Stop using <harness> without these five <noun>." Fish tags allowed.
  hookLine?: string;
  hook?: Hook;
  intro?: Intro;
  fc?: Fc;
};

export async function loadCfg(dir: string): Promise<Cfg> {
  const mod = (await import(resolve(dir, "cfg.ts"))) as { default: Cfg };
  return mod.default;
}

// Returns the value after --name, `true` for a bare flag, undefined when absent.
export function opt(argv: string[], name: string): string | true | undefined {
  const i = argv.indexOf(`--${name}`);
  if (i < 0) return undefined;
  const next = argv[i + 1];
  return next && !next.startsWith("--") ? next : true;
}

export const r3 = (n: number): number => Math.round(n * 1000) / 1000;
