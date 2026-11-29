import { encounters, type Direction } from "../src/game/data";
import {
  advanceTurn,
  applyEffects,
  createGame,
  findCollapse,
  pillarKeys,
  resolveDecision,
  type GameState,
} from "../src/game/engine";

export function settleEncounter(state: GameState): GameState {
  if (!state.encounter) return state;
  const next = {
    ...state,
    pillars: applyEffects(state.pillars, encounters[state.encounter.id].win),
    encounter: undefined,
  };
  next.ending = findCollapse(next.pillars);
  if (!next.ending) advanceTurn(next, []);
  return next;
}

export function campaignRoute(retire = false) {
  let game = createGame();
  const route: Direction[] = [];
  while (!game.ending && route.length < 19) {
    const options: Direction[] =
      game.turn === 12 ? [retire ? "left" : "right"] : ["left", "right"];
    const candidates = options.map((direction) => ({
      direction,
      next: settleEncounter(resolveDecision(game, direction).game),
    }));
    const score = (next: GameState) =>
      (next.ending && next.ending !== "victory" && next.ending !== "retire"
        ? 100000
        : 0) +
      pillarKeys.reduce((sum, key) => sum + (next.pillars[key] - 50) ** 2, 0);
    candidates.sort((a, b) => score(a.next) - score(b.next));
    route.push(candidates[0].direction);
    game = candidates[0].next;
  }
  return { route, game };
}
