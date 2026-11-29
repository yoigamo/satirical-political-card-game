import assert from "node:assert/strict";
import test from "node:test";
import {
  advisors,
  cards,
  effect,
  encounters,
  endings,
  legacies,
  memos,
  tacticCues,
  ui,
} from "../src/game/data";
import {
  applyEffects,
  beats,
  createGame,
  findCollapse,
  getImpact,
  pillarKeys,
  resolveDecision,
} from "../src/game/engine";
import { campaignRoute } from "./test-utils";

test("all four pillars begin at 50 on turn one", () => {
  const game = createGame();
  assert.equal(game.turn, 1);
  assert.deepEqual(game.pillars, effect(50, 50, 50, 50));
  assert.equal(game.history.length, 0);
});

test("the campaign has exactly three six-turn terms, in chronological order", () => {
  assert.equal(cards.length, 18);
  cards.forEach((card, index) => {
    assert.equal(card.id, index + 1);
    const term = Math.floor(index / 6);
    assert.ok(card.year >= 2017 + term * 4 && card.year <= 2020 + term * 4);
    if (index) assert.ok(card.year >= cards[index - 1].year);
  });
  assert.equal(cards[11].kind, "amendment");
  assert.deepEqual(
    cards
      .filter((card) => card.encounter)
      .map((card) => [card.id, card.encounter]),
    [
      [6, "debate"],
      [10, "nato"],
      [15, "fed"],
    ],
  );
});

test("every piece of authored copy has nonempty EN, FR, and ZH translations", () => {
  let count = 0;
  function visit(value: unknown) {
    if (!value || typeof value !== "object") return;
    if ("en" in value) {
      const localized = value as Record<string, string>;
      for (const language of ["en", "fr", "zh"])
        assert.ok(
          typeof localized[language] === "string" &&
            localized[language].length > 0,
          `Missing ${language}: ${localized.en}`,
        );
      count++;
    } else Object.values(value).forEach(visit);
  }
  [
    ui,
    advisors,
    cards,
    memos,
    encounters,
    endings,
    legacies,
    tacticCues,
  ].forEach(visit);
  assert.ok(count > 300);
  for (const card of cards) {
    for (const language of ["en", "fr", "zh"] as const)
      assert.equal(
        card.body[language].split("|").length,
        3,
        `Card ${card.id} highlighter: ${language}`,
      );
  }
});

test("impact previews exactly match committed pillar changes", () => {
  const game = createGame();
  game.memos = [{ id: "tariffs", remaining: 2 }];
  for (const direction of ["left", "right"] as const) {
    const preview = getImpact(game, direction);
    const next = resolveDecision(game, direction).game;
    assert.deepEqual(next.pillars, applyEffects(game.pillars, preview));
  }
});

test("memos activate on the next turn and expire after their stated duration", () => {
  const start = createGame();
  start.turn = 2;
  let game = resolveDecision(start, "right").game;
  assert.deepEqual(game.memos, [{ id: "wall", remaining: 3 }]);
  assert.equal(game.pillars.markets, 43);
  game = resolveDecision(game, "left").game;
  assert.equal(game.memos[0].remaining, 2);
  assert.equal(game.pillars.markets, 44);
  game = resolveDecision(game, "left").game;
  assert.equal(game.memos[0].remaining, 1);
  game = resolveDecision(game, "left").game;
  assert.equal(game.memos.length, 0);
});

test("signing the amendment unlocks Term III; shredding it retires after Term II", () => {
  const game = createGame();
  game.turn = 12;
  const signed = resolveDecision(game, "right");
  assert.equal(signed.game.turn, 13);
  assert.equal(signed.game.ending, undefined);
  assert.ok(signed.unlocks.includes("amendment"));
  const shredded = resolveDecision(game, "left");
  assert.equal(shredded.game.turn, 12);
  assert.equal(shredded.game.ending, "retire");
  assert.ok(shredded.unlocks.includes("retire"));
});

test("the toilet works both manually and automatically on special classified dossiers", () => {
  const manual = createGame();
  manual.toiletMode = true;
  const first = resolveDecision(manual, "left");
  assert.equal(first.record.mode, "flush");
  assert.ok(first.unlocks.includes("flush"));
  const automatic = createGame();
  automatic.turn = 5;
  const second = resolveDecision(automatic, "left");
  assert.equal(second.record.mode, "flush");
  assert.ok(second.unlocks.includes("flush"));
  assert.equal(resolveDecision(createGame(), "left").record.mode, "shred");
});

test("each pillar has distinct collapse and overload front pages", () => {
  const headlines = new Set<string>();
  for (const pillar of pillarKeys) {
    for (const boundary of [0, 100]) {
      const pillars = effect(50, 50, 50, 50);
      pillars[pillar] = boundary;
      const id = findCollapse(pillars);
      assert.equal(id, `${pillar}-${boundary ? "high" : "low"}`);
      assert.ok(id);
      headlines.add(endings[id].headline.en);
    }
  }
  assert.equal(headlines.size, 8);
  assert.deepEqual(
    applyEffects(effect(95, 3, 50, 50), effect(20, -20)),
    effect(100, 0, 50, 50),
  );
});

test("the three tactical choices form a complete, balanced cycle", () => {
  for (let player = 0; player < 3; player++) {
    assert.equal(beats(player, player), "tie");
    assert.equal(
      [0, 1, 2].filter((opponent) => beats(player, opponent) === "win").length,
      1,
    );
    assert.equal(
      [0, 1, 2].filter((opponent) => beats(player, opponent) === "loss").length,
      1,
    );
  }
  assert.equal(beats(0, 1), "win");
  assert.equal(beats(1, 2), "win");
  assert.equal(beats(2, 0), "win");
});

test("a balanced campaign can finish all 18 turns and all three showdowns", () => {
  const { game, route } = campaignRoute();
  assert.equal(route.length, 18);
  assert.equal(game.ending, "victory");
  assert.equal(game.history.length, 18);
  assert.equal(game.turn, 18);
  assert.equal(route[11], "right");
  assert.ok(
    pillarKeys.every((key) => game.pillars[key] > 0 && game.pillars[key] < 100),
  );
});

test("a balanced campaign can reach honorable retirement after 12 decisions", () => {
  const { game, route } = campaignRoute(true);
  assert.equal(route.length, 12);
  assert.equal(game.ending, "retire");
  assert.equal(game.history.length, 12);
});

test("pillar boundaries take precedence over retirement and final-turn victory", () => {
  const retiring = createGame();
  retiring.turn = 12;
  retiring.pillars.press = 95;
  assert.equal(resolveDecision(retiring, "left").game.ending, "press-high");
  const finishing = createGame();
  finishing.turn = 18;
  finishing.pillars.base = 95;
  assert.equal(resolveDecision(finishing, "right").game.ending, "base-high");
});

test("a reckless campaign ends early rather than skipping the failure conditions", () => {
  let game = createGame();
  while (!game.ending && game.turn < 6)
    game = resolveDecision(game, "right").game;
  assert.ok(game.ending);
  assert.notEqual(game.ending, "victory");
});

test("resolution is immutable and save data round-trips through JSON", () => {
  const game = createGame();
  const before = JSON.stringify(game);
  const next = resolveDecision(game, "right").game;
  assert.equal(JSON.stringify(game), before);
  const reloaded = JSON.parse(JSON.stringify(next));
  assert.deepEqual(reloaded.pillars, next.pillars);
  assert.equal(reloaded.turn, next.turn);
  assert.equal(reloaded.ending, next.ending);
  assert.deepEqual(
    resolveDecision(reloaded, "left").game.pillars,
    resolveDecision(next, "left").game.pillars,
  );
});
