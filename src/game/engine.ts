import {
  cards,
  effect,
  memos,
  type Direction,
  type Effects,
  type EncounterId,
  type EndingId,
  type Language,
  type MemoId,
  type Pillar,
} from "./data";

export interface DecisionRecord {
  cardId: number;
  direction: Direction;
  mode: "sign" | "shred" | "flush";
  runId: string;
  at: number;
}
export interface EncounterState {
  id: EncounterId;
  player: number;
  opponent: number;
  round: number;
  last?: { player: number; opponent: number; result: "win" | "loss" | "tie" };
}
export interface GameState {
  version: 1;
  runId: string;
  turn: number;
  pillars: Effects;
  memos: { id: MemoId; remaining: number }[];
  history: DecisionRecord[];
  wire: (
    | { kind: "card"; cardId: number; direction: Direction }
    | { kind: "showdown"; id: EncounterId; won: boolean }
  )[];
  toiletMode: boolean;
  encounter?: EncounterState;
  ending?: EndingId;
}
export interface EndingRecord {
  id: EndingId;
  at: number;
  turn: number;
  pillars: Effects;
  runId: string;
}
export interface Archive {
  decisions: DecisionRecord[];
  legacies: string[];
  endings: EndingRecord[];
}
export const pillarKeys: Pillar[] = ["base", "markets", "allies", "press"];
export const emptyArchive = (): Archive => ({
  decisions: [],
  legacies: [],
  endings: [],
});
export const createGame = (): GameState => ({
  version: 1,
  runId: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  turn: 1,
  pillars: effect(50, 50, 50, 50),
  memos: [],
  history: [],
  wire: [],
  toiletMode: false,
});

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Private browsing can disable storage. */
  }
}
export function loadGame(): GameState | null {
  const saved = readStorage<GameState | null>("executive-order-save", null);
  return saved?.version === 1 &&
    saved.turn >= 1 &&
    saved.turn <= 18 &&
    saved.pillars &&
    Array.isArray(saved.history) &&
    Array.isArray(saved.memos) &&
    Array.isArray(saved.wire)
    ? saved
    : null;
}
export function loadArchive(): Archive {
  const saved = readStorage<Archive>("executive-order-archive", emptyArchive());
  return Array.isArray(saved?.decisions) &&
    Array.isArray(saved?.legacies) &&
    Array.isArray(saved?.endings)
    ? saved
    : emptyArchive();
}
export function loadLanguage(): Language {
  const saved = readStorage<string>("executive-order-language", "en");
  return saved === "fr" || saved === "zh" ? saved : "en";
}
export function getImpact(game: GameState, direction: Direction): Effects {
  const card = cards[game.turn - 1];
  const total = {
    ...(direction === "right" ? card.rightEffects : card.leftEffects),
  };
  for (const memo of game.memos) {
    for (const key of pillarKeys) total[key] += memos[memo.id].effects[key];
  }
  return total;
}
export function applyEffects(pillars: Effects, changes: Effects): Effects {
  return Object.fromEntries(
    pillarKeys.map((key) => [
      key,
      Math.max(0, Math.min(100, pillars[key] + changes[key])),
    ]),
  ) as Effects;
}
export function findCollapse(pillars: Effects): EndingId | undefined {
  for (const key of pillarKeys) {
    if (pillars[key] <= 0) return `${key}-low`;
    if (pillars[key] >= 100) return `${key}-high`;
  }
}
export function resolveDecision(
  game: GameState,
  direction: Direction,
): { game: GameState; record: DecisionRecord; unlocks: string[] } {
  const card = cards[game.turn - 1];
  const flushed = direction === "left" && (game.toiletMode || card.flushable);
  const record: DecisionRecord = {
    cardId: card.id,
    direction,
    mode: direction === "right" ? "sign" : flushed ? "flush" : "shred",
    runId: game.runId,
    at: Date.now(),
  };
  const pillars = applyEffects(game.pillars, getImpact(game, direction));
  const active = game.memos
    .filter((memo) => memo.remaining > 1)
    .map((memo) => ({ ...memo, remaining: memo.remaining - 1 }));
  if (card.memo?.on === direction)
    active.push({ id: card.memo.id, remaining: memos[card.memo.id].duration });
  const history = [...game.history, record];
  const next: GameState = {
    ...game,
    pillars,
    memos: active,
    history,
    wire: [...game.wire, { kind: "card", cardId: card.id, direction }],
  };
  const unlocks: string[] = [];
  if (history.filter((item) => item.direction === "right").length >= 5)
    unlocks.push("sharpie");
  if (history.filter((item) => item.direction === "left").length >= 5)
    unlocks.push("shred");
  if (flushed) unlocks.push("flush");
  if (card.id === 4 && direction === "right") unlocks.push("arctic");
  if (card.id === 3 && direction === "right") unlocks.push("midnight");
  next.ending = findCollapse(pillars);
  if (!next.ending && card.id === 12 && direction === "left") {
    next.ending = "retire";
    unlocks.push("retire");
  } else {
    if (!next.ending && card.id === 12) unlocks.push("amendment");
    if (!next.ending && card.encounter)
      next.encounter = { id: card.encounter, player: 0, opponent: 0, round: 1 };
    if (!next.ending && !card.encounter) advanceTurn(next, unlocks);
  }
  return { game: next, record, unlocks };
}
export function advanceTurn(game: GameState, unlocks: string[]) {
  if (game.turn === 18) {
    game.ending = "victory";
    unlocks.push("victory");
  } else game.turn += 1;
}
export function beats(player: number, opponent: number) {
  if (player === opponent) return "tie";
  return (player === 0 && opponent === 1) ||
    (player === 1 && opponent === 2) ||
    (player === 2 && opponent === 0)
    ? "win"
    : "loss";
}
