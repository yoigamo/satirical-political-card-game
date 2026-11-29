import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import {
  cards,
  encounters,
  ui,
  type Direction,
  type Language,
} from "../src/game/data";
import { createGame, type GameState } from "../src/game/engine";
import { campaignRoute } from "./test-utils";

await mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors: string[] = [];
page.on("pageerror", (error) => errors.push(error.message));
const save = () =>
  page.evaluate(() =>
    JSON.parse(localStorage.getItem("executive-order-save") || "null"),
  ) as Promise<GameState>;
const waitHistory = (count: number) =>
  page.waitForFunction(
    (value) =>
      JSON.parse(localStorage.getItem("executive-order-save") || "{}").history
        ?.length === value,
    count,
    { timeout: 8000 },
  );
const noOverflow = async (label: string) => {
  const sizes = await page.evaluate(() => ({
    viewport: innerWidth,
    page: document.documentElement.scrollWidth,
  }));
  assert.ok(
    sizes.page <= sizes.viewport,
    `${label}: horizontal overflow ${JSON.stringify(sizes)}`,
  );
};

async function finishShowdown(checkLanguages = false) {
  let current = await save();
  if (checkLanguages && current.encounter) {
    const id = current.encounter.id;
    await page.keyboard.press("p");
    await page.locator(".pause-modal").waitFor();
    await page
      .getByRole("button", { name: "RETURN TO TITLE", exact: true })
      .click();
    await page.locator(".pause-modal").waitFor({ state: "hidden" });
    await page.waitForFunction(() => document.body.style.overflow !== "hidden");
    await page.locator(".oath-button").click();
    await page.locator(".showdown-modal").waitFor();
    assert.equal((await save()).encounter?.id, id);
    for (const language of ["fr", "zh", "en"] as Language[]) {
      await page
        .locator(".language-switch")
        .getByRole("button", { name: language.toUpperCase(), exact: true })
        .click();
      await page
        .locator(".showdown-modal h2")
        .filter({ hasText: encounters[id].title[language] })
        .waitFor();
      assert.equal((await save()).encounter?.id, id);
    }
    await page.waitForTimeout(200);
    await page.screenshot({ path: "artifacts/showdown-desktop.png" });
    await page.keyboard.press("1");
    await page.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem("executive-order-save") || "{}")
          .encounter?.last?.result === "tie",
    );
    assert.equal((await save()).encounter?.player, 0);
    assert.equal((await save()).encounter?.opponent, 0);
    await page.locator(".round-result .button").click();
    await page.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem("executive-order-save") || "{}")
          .encounter?.round === 2,
    );
    await page.keyboard.press("3");
    await page.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem("executive-order-save") || "{}")
          .encounter?.last?.result === "loss",
    );
    await page.reload();
    await page.locator(".oath-button").click();
    await page.locator(".round-result").waitFor();
    assert.equal((await save()).encounter?.opponent, 1);
    current = await save();
  }
  while (current.encounter) {
    const encounter = current.encounter;
    if (!encounter.last) {
      const enemy =
        encounters[encounter.id].sequence[
          (encounter.round - 1) % encounters[encounter.id].sequence.length
        ];
      const tactic = [2, 0, 1][enemy];
      await page.keyboard.press(String(tactic + 1));
      await page.waitForFunction(
        () =>
          !!JSON.parse(localStorage.getItem("executive-order-save") || "{}")
            .encounter?.last,
      );
    }
    const before = await save();
    await page.locator(".round-result .button").click();
    await page.waitForFunction((round) => {
      const state = JSON.parse(
        localStorage.getItem("executive-order-save") || "{}",
      );
      return !state.encounter || state.encounter.round !== round;
    }, before.encounter?.round);
    current = await save();
  }
}

async function playRoute(route: Direction[], detailed = false) {
  for (let index = 0; index < route.length; index++) {
    const current = await save();
    assert.equal(current.turn, index + 1);
    if (detailed && index === 4)
      assert.equal(await page.locator(".toilet-art").count(), 1);
    if (detailed && index === 11) {
      await page.locator(".dossier.kind-amendment").waitFor();
      await page.screenshot({
        path: "artifacts/amendment-desktop.png",
        fullPage: true,
      });
    }
    if (detailed && index === 6) {
      await page.reload();
      await page.locator(".oath-button").click();
      await page
        .locator(".dossier h2")
        .filter({ hasText: cards[index].title.en })
        .waitFor();
      assert.equal((await save()).turn, 7);
      assert.equal((await save()).history.length, 6);
    }
    if (detailed && index === 0) {
      await page.locator(".toilet-toggle").click();
      await page.locator(".toilet-art").waitFor();
      const bounds = await page.locator(".dossier").boundingBox();
      assert.ok(bounds);
      const x = bounds.x + bounds.width / 2;
      const y = bounds.y + bounds.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x - 135, y + 5, { steps: 12 });
      await page.mouse.up();
      await page.waitForTimeout(450);
      await page.screenshot({ path: "artifacts/flush-action.png" });
    } else if (detailed && index === 2) {
      await page
        .locator(route[index] === "right" ? ".tray-button" : ".station-device")
        .click();
    } else if (detailed && index === 3) {
      await page
        .locator(route[index] === "right" ? ".sign-button" : ".destroy-button")
        .click();
    } else
      await page.keyboard.press(route[index] === "right" ? "ArrowRight" : "a");
    await waitHistory(index + 1);
    if (detailed && index === 0) {
      assert.equal((await save()).history[0].mode, "flush");
      await page.locator(".toilet-toggle").click();
    }
    if ((await save()).encounter) await finishShowdown(detailed && index === 5);
  }
}

try {
  await page.goto(process.env.TEST_URL || "http://localhost:5173");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1300);
  await page.screenshot({
    path: "artifacts/title-desktop.png",
    fullPage: true,
  });
  await noOverflow("Desktop title");
  for (const language of ["fr", "zh", "en"] as Language[]) {
    await page
      .getByRole("button", { name: language.toUpperCase(), exact: true })
      .click();
    await page
      .locator(".title-message h2")
      .filter({ hasText: ui.titleLine[language] })
      .waitFor();
  }
  await page.getByRole("button", { name: "HOW TO RULE", exact: true }).click();
  await page.locator(".help-modal").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".help-modal").waitFor({ state: "hidden" });
  await page.keyboard.press("m");
  await page.waitForFunction(
    () => localStorage.getItem("executive-order-muted") === "true",
  );
  await page
    .getByRole("button", { name: "TAKE THE OATH", exact: true })
    .click();
  await page.locator(".dossier h2").waitFor();
  await page.locator(".sign-button").hover();
  assert.equal(await page.locator(".impact-change").count(), 4);
  assert.equal(await page.locator(".signature-preview").count(), 1);
  await page.mouse.move(50, 90);
  await page.keyboard.press("p");
  await page.locator(".pause-modal").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".pause-modal").waitFor({ state: "hidden" });
  await page.waitForTimeout(4500);
  await page.screenshot({ path: "artifacts/desk-desktop.png", fullPage: true });
  await playRoute(campaignRoute().route, true);
  assert.equal((await save()).ending, "victory");
  await page.locator(".ending-headline").waitFor();
  await page.screenshot({
    path: "artifacts/victory-desktop.png",
    fullPage: true,
  });
  await page.locator(".archive-link").click();
  await page.locator(".archive-search input").fill("Greenland");
  assert.equal(await page.locator(".archive-record").count(), 2);
  await page.locator(".record-toggle").first().click();
  await page.locator(".record-detail").waitFor();
  await page.getByRole("tab", { name: /^LEGACIES/ }).click();
  assert.ok((await page.locator(".legacy-item.unlocked").count()) >= 7);
  await page.getByRole("tab", { name: /^FRONT PAGES/ }).click();
  await page.locator(".frontpage-record").click();
  await page.locator(".archive-content .ending-newspaper").waitFor();
  await page.screenshot({
    path: "artifacts/archive-desktop.png",
    fullPage: true,
  });
  await page.keyboard.press("Escape");
  await page.locator(".archive-modal").waitFor({ state: "hidden" });
  await page.reload();
  assert.equal(
    (
      await page.evaluate(() =>
        JSON.parse(localStorage.getItem("executive-order-archive") || "{}"),
      )
    ).decisions.length,
    18,
  );
  await page.locator(".oath-button").click();
  await page.locator(".dossier").waitFor();
  await playRoute(campaignRoute(true).route);
  assert.equal((await save()).ending, "retire");
  await page.locator(".ending-headline").waitFor();
  await page
    .getByRole("button", { name: "HISTORY, REPEATED", exact: true })
    .click();
  await page.locator(".dossier").waitFor();
  let count = 0;
  while (!(await save()).ending && count < 6) {
    await page.keyboard.press("d");
    await waitHistory(++count);
  }
  assert.ok(
    (await save()).ending?.endsWith("-low") ||
      (await save()).ending?.endsWith("-high"),
  );
  assert.equal(
    (
      await page.evaluate(() =>
        JSON.parse(localStorage.getItem("executive-order-archive") || "{}"),
      )
    ).endings.length,
    3,
  );
  console.log(
    "PASS: complete 18-turn victory, 12-turn retirement, early collapse, showdowns, pointer drag, keys, audio toggle, archive, reload persistence.",
  );

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
    for (const language of ["en", "fr", "zh"] as Language[]) {
      for (const turn of [1, 12, 18]) {
        const state = createGame();
        state.turn = turn;
        await page.evaluate(
          ({ state, language }) => {
            localStorage.setItem("executive-order-save", JSON.stringify(state));
            localStorage.setItem(
              "executive-order-language",
              JSON.stringify(language),
            );
          },
          { state, language },
        );
        await page.reload();
        await page.locator(".oath-button").click();
        await page
          .locator(".dossier h2")
          .filter({ hasText: cards[turn - 1].title[language] })
          .waitFor();
        await page.waitForTimeout(400);
        await noOverflow(`${width}px, ${language}, turn ${turn}`);
        if (width === 390 && turn === 1)
          await page.screenshot({
            path: `artifacts/desk-mobile-${language}.png`,
            fullPage: true,
          });
      }
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() =>
    localStorage.setItem("executive-order-language", JSON.stringify("en")),
  );
  await page.reload();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "artifacts/title-mobile.png", fullPage: true });
  await noOverflow("Mobile title");
  await page.locator(".oath-button").click();
  await page.locator(".dossier").waitFor();
  await page.getByRole("button", { name: "ZH", exact: true }).click();
  await page.locator(".archive-link").click();
  await page.locator(".archive-modal").waitFor();
  await noOverflow("Mobile Chinese archive");
  await page.screenshot({
    path: "artifacts/archive-mobile-zh.png",
    fullPage: true,
  });
  assert.deepEqual(errors, []);
  console.log(
    "PASS: 45 responsive desk combinations, mobile title and Chinese archive, zero horizontal overflow, zero browser exceptions.",
  );
} finally {
  await browser.close();
}
