import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  ChevronRight,
  CircleHelp,
  FileText,
  FolderArchive,
  Globe2,
  Keyboard,
  Landmark,
  MoveHorizontal,
  Newspaper as NewspaperIcon,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  ShieldCheck,
  UsersRound,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  advisors,
  cards,
  encounters,
  memos,
  ui,
  type Direction,
  type Language,
  type Text,
} from "./game/data";
import {
  advanceTurn,
  applyEffects,
  beats,
  createGame,
  findCollapse,
  getImpact,
  loadArchive,
  loadGame,
  loadLanguage,
  pillarKeys,
  readStorage,
  resolveDecision,
  writeStorage,
  type Archive,
  type DecisionRecord,
  type EndingRecord,
  type GameState,
} from "./game/engine";
import { playSound } from "./game/audio";
import {
  ApprovedTray,
  ExecutiveSeal,
  PaperStrips,
  Portrait,
  ShredderArt,
  Signature,
  ToiletArt,
} from "./components/DeskArt";
import {
  ArchiveModal,
  Help,
  LegacyToast,
  ModalFrame,
  Newspaper,
  Showdown,
} from "./components/Overlays";

type Modal = "help" | "pause" | "archive" | "restart" | null;

export default function App() {
  const [language, setLanguage] = useState<Language>(loadLanguage);
  const [muted, setMuted] = useState(() =>
    readStorage<boolean>("executive-order-muted", false),
  );
  const [game, setGame] = useState<GameState | null>(loadGame);
  const [archive, setArchive] = useState<Archive>(loadArchive);
  const [screen, setScreen] = useState<"title" | "desk">("title");
  const [modal, setModal] = useState<Modal>(null);
  const [preview, setPreview] = useState<Direction | null>(null);
  const [decision, setDecision] = useState<Direction | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const gameRef = useRef(game);
  const archiveRef = useRef(archive);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const toastTimer = useRef<number | undefined>(undefined);
  const t = (value: Text) => value[language];

  useEffect(() => {
    writeStorage("executive-order-language", language);
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
  }, [language]);
  useEffect(() => {
    writeStorage("executive-order-muted", muted);
  }, [muted]);
  useEffect(() => {
    if (game) writeStorage("executive-order-save", game);
  }, [game]);
  useEffect(() => {
    writeStorage("executive-order-archive", archive);
  }, [archive]);
  useEffect(
    () => () => {
      timers.current.forEach(window.clearTimeout);
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const updateGame = (next: GameState) => {
    gameRef.current = next;
    setGame(next);
  };

  function saveProgress(
    next: GameState,
    record?: DecisionRecord,
    unlocks: string[] = [],
  ) {
    const previous = archiveRef.current;
    const fresh = unlocks.filter((id) => !previous.legacies.includes(id));
    const saved: Archive = {
      decisions:
        record &&
        !previous.decisions.some(
          (item) =>
            item.runId === record.runId && item.cardId === record.cardId,
        )
          ? [...previous.decisions, record]
          : previous.decisions,
      legacies: [...new Set([...previous.legacies, ...unlocks])],
      endings:
        next.ending &&
        !previous.endings.some((item) => item.runId === next.runId)
          ? [
              ...previous.endings,
              {
                id: next.ending,
                at: Date.now(),
                turn: next.turn,
                pillars: next.pillars,
                runId: next.runId,
              },
            ]
          : previous.endings,
    };
    archiveRef.current = saved;
    setArchive(saved);
    if (fresh.length) {
      setToast(fresh[0]);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(null), 4200);
    }
  }

  function startGame() {
    const next = createGame();
    updateGame(next);
    saveProgress(next, undefined, ["oath"]);
    setModal(null);
    setPreview(null);
    setDecision(null);
    setScreen("desk");
    window.scrollTo({ top: 0, behavior: "auto" });
    busy.current = false;
    playSound("click", muted);
  }

  function choose(direction: Direction) {
    const current = gameRef.current;
    if (
      !current ||
      busy.current ||
      current.ending ||
      current.encounter ||
      modal ||
      screen !== "desk"
    )
      return;
    busy.current = true;
    setDecision(direction);
    setPreview(direction);
    const flush =
      direction === "left" &&
      (current.toiletMode || cards[current.turn - 1].flushable);
    playSound(
      direction === "right" ? "sign" : flush ? "flush" : "shred",
      muted,
    );
    const timer = window.setTimeout(() => {
      const result = resolveDecision(current, direction);
      updateGame(result.game);
      saveProgress(result.game, result.record, result.unlocks);
      setDecision(null);
      setPreview(null);
      busy.current = false;
      if (window.innerWidth <= 760)
        window.scrollTo({ top: 0, behavior: "smooth" });
      if (result.game.ending)
        playSound(
          result.game.ending === "retire" || result.game.ending === "victory"
            ? "win"
            : "loss",
          muted,
        );
    }, 1100);
    timers.current.push(timer);
  }

  function chooseTactic(tactic: number) {
    const current = gameRef.current;
    const state = current?.encounter;
    if (!current || !state || state.last || modal) return;
    const encounter = encounters[state.id];
    const opponent =
      encounter.sequence[(state.round - 1) % encounter.sequence.length];
    const result = beats(tactic, opponent);
    updateGame({
      ...current,
      encounter: {
        ...state,
        player: state.player + (result === "win" ? 1 : 0),
        opponent: state.opponent + (result === "loss" ? 1 : 0),
        last: { player: tactic, opponent, result },
      },
    });
    playSound(result === "tie" ? "click" : result, muted);
  }

  function nextRound() {
    const current = gameRef.current;
    const state = current?.encounter;
    if (!current || !state?.last) return;
    if (state.player >= 2 || state.opponent >= 2) {
      const won = state.player >= 2;
      const encounter = encounters[state.id];
      const pillars = applyEffects(
        current.pillars,
        won ? encounter.win : encounter.loss,
      );
      const next: GameState = {
        ...current,
        pillars,
        encounter: undefined,
        wire: [...current.wire, { kind: "showdown", id: state.id, won }],
        ending: findCollapse(pillars),
      };
      const unlocks = won ? [state.id] : [];
      if (!next.ending) advanceTurn(next, unlocks);
      updateGame(next);
      saveProgress(next, undefined, unlocks);
    } else
      updateGame({
        ...current,
        encounter: { ...state, round: state.round + 1, last: undefined },
      });
    playSound("click", muted);
  }

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.repeat
      )
        return;
      const key = event.key.toLowerCase();
      if (key === "m") {
        event.preventDefault();
        setMuted((value) => !value);
        return;
      }
      if (key === "escape" || key === "p") {
        event.preventDefault();
        if (modal) setModal(null);
        else if (screen === "desk" && game && !game.ending && !busy.current)
          setModal("pause");
        return;
      }
      if (modal || screen !== "desk") return;
      if (game?.encounter) {
        if (["1", "2", "3"].includes(key)) {
          event.preventDefault();
          chooseTactic(Number(key) - 1);
        }
        if ((key === "enter" || key === " ") && game.encounter.last) {
          event.preventDefault();
          nextRound();
        }
        return;
      }
      if (key === "arrowleft" || key === "a") {
        event.preventDefault();
        choose("left");
      }
      if (key === "arrowright" || key === "d") {
        event.preventDefault();
        choose("right");
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  });

  function returnToTitle() {
    setScreen("title");
    setModal(null);
    setPreview(null);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
  const activeGame = screen === "desk" && game;
  const endingRecord: EndingRecord | undefined =
    activeGame && game.ending
      ? {
          id: game.ending,
          at: Date.now(),
          turn: game.turn,
          pillars: game.pillars,
          runId: game.runId,
        }
      : undefined;

  return (
    <div
      className={`app-shell ${screen === "title" ? "screen-title" : "screen-desk"} language-${language}`}
    >
      <div className="ambient-grain" aria-hidden="true" />
      <Header
        language={language}
        setLanguage={setLanguage}
        muted={muted}
        onMute={() => setMuted((value) => !value)}
        inGame={screen === "desk"}
        onArchive={() => setModal("archive")}
        onPause={() => setModal("pause")}
        onHome={() => (screen === "desk" ? setModal("pause") : undefined)}
      />
      <AnimatePresence mode="wait">
        {screen === "title" ? (
          <motion.main
            className="title-screen"
            key="title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <div className="title-copy">
              <motion.div
                className="title-eyebrow"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <span />
                {t(ui.satire)}
              </motion.div>
              <motion.h1
                className="hero-brand"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12 }}
              >
                <span>EXECUTIVE</span>
                <span className="brand-order">
                  ORDER<span className="order-period">.</span>
                </span>
                <span className="brand-subtitle">{t(ui.subtitle)}</span>
              </motion.h1>
              <motion.div
                className="title-message"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.35 }}
              >
                <h2>{t(ui.titleLine)}</h2>
                <p>{t(ui.titleDescription)}</p>
                <div className="title-actions">
                  <button
                    className="button button-cream oath-button"
                    onClick={() => {
                      if (game && !game.ending) {
                        setScreen("desk");
                        playSound("click", muted);
                      } else startGame();
                    }}
                  >
                    {t(game && !game.ending ? ui.continue : ui.takeOath)}
                    <ArrowUpRight size={22} />
                  </button>
                  <button
                    className="title-help"
                    onClick={() => setModal("help")}
                  >
                    {t(ui.howTo)}
                    <CircleHelp size={16} />
                  </button>
                </div>
                {game && !game.ending && (
                  <button
                    className="new-presidency-link"
                    onClick={() => setModal("restart")}
                  >
                    <RotateCcw size={12} />
                    {t(ui.newGame)}
                  </button>
                )}
              </motion.div>
            </div>
            <footer className="title-footer">
              <span>{t(ui.fiction)}</span>
              <span className="title-footer-right">
                <span className="status-dot" />
                2017 / 2028
              </span>
            </footer>
          </motion.main>
        ) : activeGame && endingRecord ? (
          <motion.main
            className="ending-screen"
            key="ending"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Newspaper record={endingRecord} language={language} />
            <div className="ending-actions">
              <button className="button button-red" onClick={startGame}>
                {t(ui.playAgain)}
                <RotateCcw size={17} />
              </button>
              <button
                className="button button-outline"
                onClick={() => setModal("archive")}
              >
                {t(ui.archive)}
                <FolderArchive size={17} />
              </button>
              <button className="text-button" onClick={returnToTitle}>
                {t(ui.mainMenu)}
              </button>
            </div>
          </motion.main>
        ) : (
          activeGame && (
            <motion.main
              key="desk"
              className="game-main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <GameHud game={game} language={language} preview={preview} />
              <Desk
                game={game}
                language={language}
                preview={preview}
                setPreview={setPreview}
                decision={decision}
                onChoose={choose}
                onToiletToggle={() => {
                  if (!busy.current && !modal && !game.encounter)
                    updateGame({ ...game, toiletMode: !game.toiletMode });
                }}
                onArchive={() => setModal("archive")}
              />
              <footer className="game-footer">
                <button onClick={() => setModal("help")}>
                  <CircleHelp size={15} />
                  {t(ui.howTo)}
                </button>
                <span className="keyboard-help">
                  <Keyboard size={15} />
                  <kbd>←</kbd>
                  <kbd>A</kbd>
                  <span>{t(ui.shred)}</span>
                  <span className="key-divider">/</span>
                  <kbd>→</kbd>
                  <kbd>D</kbd>
                  <span>{t(ui.sign)}</span>
                  <span className="key-divider">/</span>
                  <kbd>P</kbd>
                  <span>{t(ui.pause)}</span>
                  <kbd>M</kbd>
                  <span>{t(ui.mute)}</span>
                </span>
                <span className="footer-saved">
                  <ShieldCheck size={13} />
                  {t(ui.record)}
                </span>
              </footer>
            </motion.main>
          )
        )}
      </AnimatePresence>
      <AnimatePresence>
        {activeGame && game.encounter && !game.ending && (
          <Showdown
            state={game.encounter}
            language={language}
            onChoose={chooseTactic}
            onNext={nextRound}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {modal === "help" && (
          <Help language={language} onClose={() => setModal(null)} />
        )}
        {modal === "archive" && (
          <ArchiveModal
            archive={archive}
            language={language}
            onClose={() => setModal(null)}
          />
        )}
        {modal === "pause" && (
          <ModalFrame
            closeLabel={t(ui.close)}
            label={t(ui.pause)}
            onClose={() => setModal(null)}
            className="pause-modal"
          >
            <ExecutiveSeal />
            <p className="eyebrow ink-red">{t(ui.office)}</p>
            <h2>{t(ui.pauseTitle)}</h2>
            <p className="pause-description">{t(ui.pauseDescription)}</p>
            <button
              className="button button-red full-width"
              onClick={() => setModal(null)}
            >
              {t(ui.resume)}
              <Play size={16} />
            </button>
            <button
              className="pause-menu-button"
              onClick={() => setModal("help")}
            >
              <CircleHelp size={17} />
              {t(ui.howTo)}
              <ChevronRight size={16} />
            </button>
            <button
              className="pause-menu-button"
              onClick={() => setMuted((value) => !value)}
            >
              {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
              {t(muted ? ui.soundOff : ui.soundOn)}
              <kbd>M</kbd>
            </button>
            <button className="pause-menu-button" onClick={returnToTitle}>
              <ArrowLeft size={17} />
              {t(ui.mainMenu)}
              <ChevronRight size={16} />
            </button>
            <p className="saved-note">{t(ui.saved)}</p>
          </ModalFrame>
        )}
        {modal === "restart" && (
          <ModalFrame
            closeLabel={t(ui.close)}
            label={t(ui.newGame)}
            onClose={() => setModal(null)}
            className="restart-modal"
          >
            <p className="eyebrow ink-red">{t(ui.newGame)}</p>
            <h2>{t(ui.restartTitle)}</h2>
            <p className="modal-intro">{t(ui.restartBody)}</p>
            <button
              className="button button-red full-width"
              onClick={startGame}
            >
              {t(ui.takeOath)}
              <ArrowRight size={18} />
            </button>
            <button
              className="text-button full-width"
              onClick={() => setModal(null)}
            >
              {t(ui.cancel)}
            </button>
          </ModalFrame>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && <LegacyToast id={toast} language={language} />}
      </AnimatePresence>
    </div>
  );
}

function Header({
  language,
  setLanguage,
  muted,
  onMute,
  inGame,
  onArchive,
  onPause,
  onHome,
}: {
  language: Language;
  setLanguage: (language: Language) => void;
  muted: boolean;
  onMute: () => void;
  inGame: boolean;
  onArchive: () => void;
  onPause: () => void;
  onHome: () => void;
}) {
  const t = (value: Text) => value[language];
  return (
    <header className={`site-header ${inGame ? "game-header" : ""}`}>
      <button
        className="office-logo"
        onClick={onHome}
        aria-label="Executive Order: The Resolute Desk"
      >
        <ExecutiveSeal />
        <span>
          {t(ui.office)}
          <small>{t(ui.subtitle)}</small>
        </span>
      </button>
      <span className="header-edition">
        {inGame ? t(ui.administration) : "WASHINGTON, D.C. · EST. 2017"}
      </span>
      <nav className="header-controls" aria-label={t(ui.office)}>
        <button
          className="archive-link"
          onClick={onArchive}
          title={t(ui.archive)}
          aria-label={t(ui.archive)}
        >
          <FolderArchive size={17} />
          <span>{t(ui.archive)}</span>
        </button>
        <div className="language-switch" aria-label="Language / Langue / 语言">
          {(["en", "fr", "zh"] as Language[]).map((value) => (
            <button
              key={value}
              onClick={() => setLanguage(value)}
              className={language === value ? "active" : ""}
              aria-pressed={language === value}
              title={
                value === "en"
                  ? "English"
                  : value === "fr"
                    ? "Français"
                    : "简体中文"
              }
            >
              {value.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          className="icon-button sound-button"
          onClick={onMute}
          aria-label={t(muted ? ui.soundOff : ui.soundOn)}
          title={`${t(muted ? ui.soundOff : ui.soundOn)} (M)`}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        {inGame && (
          <button
            className="icon-button"
            onClick={onPause}
            title={`${t(ui.pause)} (P)`}
            aria-label={t(ui.pause)}
          >
            <Pause size={18} />
          </button>
        )}
      </nav>
    </header>
  );
}

function GameHud({
  game,
  language,
  preview,
}: {
  game: GameState;
  language: Language;
  preview: Direction | null;
}) {
  const t = (value: Text) => value[language];
  const icons = {
    base: UsersRound,
    markets: ChartNoAxesCombined,
    allies: Globe2,
    press: NewspaperIcon,
  };
  const impact = preview ? getImpact(game, preview) : undefined;
  const term = Math.ceil(game.turn / 6);
  return (
    <section className="game-hud" aria-label={t(ui.timeline)}>
      <div className="pillars">
        {pillarKeys.map((key) => {
          const Icon = icons[key];
          const change = impact?.[key];
          const warning = game.pillars[key] < 20 || game.pillars[key] > 80;
          return (
            <div
              className={`pillar ${warning ? "pillar-warning" : ""} ${preview ? "has-preview" : ""}`}
              key={key}
              title={`${t(ui[key])}: ${game.pillars[key]}${change !== undefined ? ` (${change > 0 ? "+" : ""}${change})` : ""}`}
            >
              <Icon size={24} strokeWidth={1.5} />
              <div className="pillar-detail">
                <div className="pillar-label">
                  <span>{t(ui[key])}</span>
                  <strong>
                    {game.pillars[key]}
                    <span>/100</span>
                  </strong>
                </div>
                <div
                  className="pillar-track"
                  role="meter"
                  aria-label={t(ui[key])}
                  aria-valuenow={game.pillars[key]}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div
                    animate={{ width: `${game.pillars[key]}%` }}
                    transition={{ duration: 0.7 }}
                  />
                  {change !== undefined && (
                    <span
                      className="pillar-ghost"
                      style={{
                        left: `${Math.min(game.pillars[key], Math.max(0, game.pillars[key] + change))}%`,
                        width: `${Math.min(Math.abs(change), change < 0 ? game.pillars[key] : 100 - game.pillars[key])}%`,
                      }}
                    />
                  )}
                </div>
              </div>
              <AnimatePresence>
                {change !== undefined && (
                  <motion.span
                    key={`${preview}-${change}`}
                    className={`impact-change ${change > 0 ? "impact-positive" : change < 0 ? "impact-negative" : ""}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <span>
                      {change > 0 ? "+" : ""}
                      {change}
                    </span>
                    <i />
                    <i className={Math.abs(change) >= 7 ? "" : "dim"} />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <div className="timeline">
        <div className="timeline-meta">
          <span>{t(ui.timeline)}</span>
          <strong>
            {cards[game.turn - 1].year}
            <span>
              {t(ui.turn)} {String(game.turn).padStart(2, "0")} / 18
            </span>
          </strong>
        </div>
        <div className="term-tracks">
          {[1, 2, 3].map((value) => (
            <div
              className={`term-track ${value === term ? "current-term" : value < term ? "completed-term" : "future-term"}`}
              key={value}
            >
              <div className="term-label">
                <strong>
                  {t(
                    value === 1 ? ui.term1 : value === 2 ? ui.term2 : ui.term3,
                  )}
                </strong>
                <span>
                  {value === 1
                    ? "2017–2020"
                    : value === 2
                      ? "2021–2024"
                      : "2025–2028"}
                </span>
                {value === 3 && term < 3 && (
                  <Landmark size={11} aria-label={t(ui.locked)} />
                )}
              </div>
              <div className="term-ticks">
                {Array.from({ length: 6 }, (_, index) => {
                  const turn = (value - 1) * 6 + index + 1;
                  return (
                    <i
                      key={turn}
                      className={
                        turn < game.turn
                          ? "tick-done"
                          : turn === game.turn
                            ? "tick-current"
                            : ""
                      }
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Desk({
  game,
  language,
  preview,
  setPreview,
  decision,
  onChoose,
  onToiletToggle,
  onArchive,
}: {
  game: GameState;
  language: Language;
  preview: Direction | null;
  setPreview: (value: Direction | null) => void;
  decision: Direction | null;
  onChoose: (direction: Direction) => void;
  onToiletToggle: () => void;
  onArchive: () => void;
}) {
  const t = (value: Text) => value[language];
  const card = cards[game.turn - 1];
  const advisor = advisors[card.advisor];
  const toilet = game.toiletMode || !!card.flushable;
  const disabled = !!decision || !!game.encounter;
  const totalSigned = game.history.filter(
    (item) => item.direction === "right",
  ).length;
  const wire = game.wire.slice(-3).reverse();
  return (
    <section
      className={`desk-layout ${decision ? `deciding-${decision}` : ""}`}
      aria-label={t(ui.subtitle)}
    >
      <aside className="desk-left">
        <div className="shredder-station">
          <div className="station-label">
            <span className="station-number">01</span>
            <h2>{t(toilet ? ui.toilet : ui.shredder)}</h2>
          </div>
          <button
            className={`station-device ${preview === "left" ? "station-hover" : ""}`}
            disabled={disabled}
            onClick={() => onChoose("left")}
            onMouseEnter={() => !disabled && setPreview("left")}
            onMouseLeave={() => !decision && setPreview(null)}
            onFocus={() => !disabled && setPreview("left")}
            onBlur={() => !decision && setPreview(null)}
            aria-label={`${t(toilet ? ui.flush : ui.shred)}: ${t(card.left)}`}
          >
            {toilet ? (
              <ToiletArt active={decision === "left"} />
            ) : (
              <ShredderArt active={decision === "left"} />
            )}
            {decision === "left" && <PaperStrips flush={toilet} />}
            <span className="station-click-arrow">
              <ArrowDown size={14} />
            </span>
          </button>
          <p className="station-hint">{t(ui.destroyHint)}</p>
          <button
            className="toilet-toggle"
            role="switch"
            aria-checked={game.toiletMode}
            onClick={onToiletToggle}
            disabled={disabled}
          >
            <span>{t(ui.toiletMode)}</span>
            <span className={`toggle-track ${game.toiletMode ? "is-on" : ""}`}>
              <i />
            </span>
            <small>{t(game.toiletMode ? ui.on : ui.off)}</small>
          </button>
          {card.flushable && (
            <p className="bathroom-protocol">{t(ui.autoFlush)}</p>
          )}
        </div>
        <div className="memos-station">
          <div className="station-label">
            <span className="station-number">02</span>
            <h2>{t(ui.activeMemos)}</h2>
            <span className="memo-count">{game.memos.length}</span>
          </div>
          {game.memos.length === 0 ? (
            <div className="empty-memos">
              <span className="empty-pin" />
              <p>{t(ui.noMemos)}</p>
            </div>
          ) : (
            <div className="memo-stack">
              {game.memos.map((memo) => (
                <motion.div
                  className="desk-memo"
                  key={memo.id}
                  initial={{ opacity: 0, rotate: -6, y: -20 }}
                  animate={{ opacity: 1, rotate: -2, y: 0 }}
                >
                  <span className="memo-pin" />
                  <span className="memo-duration">
                    {memo.remaining} {t(ui.turnsLeft)}
                  </span>
                  <h3>{t(memos[memo.id].title)}</h3>
                  <p>{t(memos[memo.id].body)}</p>
                  <div className="memo-effects">
                    {pillarKeys
                      .filter((key) => memos[memo.id].effects[key] !== 0)
                      .map((key) => (
                        <span key={key}>
                          {t(ui[key])}{" "}
                          <b>
                            {memos[memo.id].effects[key] > 0 ? "+" : ""}
                            {memos[memo.id].effects[key]}
                          </b>
                        </span>
                      ))}
                    <small>{t(ui.perTurn)}</small>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </aside>
      <div className="dossier-station">
        <div className="dossier-station-top">
          <span>{t(ui.incoming)}</span>
          <span>
            <FileText size={12} />
            {String(game.turn).padStart(3, "0")} / 018
          </span>
        </div>
        <div className="document-stage" aria-live="polite" aria-atomic="true">
          <div className={`paper-underlay underlay-back kind-${card.kind}`} />
          <div className={`paper-underlay underlay-front kind-${card.kind}`} />
          <AnimatePresence mode="wait">
            <motion.article
              key={card.id}
              className={`dossier kind-${card.kind} ${preview ? `preview-${preview}` : ""} ${decision ? `committed-${decision}` : ""}`}
              drag={disabled ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.72}
              dragMomentum={false}
              onDrag={(_, info) => {
                if (!decision)
                  setPreview(
                    info.offset.x > 24
                      ? "right"
                      : info.offset.x < -24
                        ? "left"
                        : null,
                  );
              }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 75 || info.velocity.x > 550)
                  onChoose("right");
                else if (info.offset.x < -75 || info.velocity.x < -550)
                  onChoose("left");
                else setPreview(null);
              }}
              initial={{ y: -22, opacity: 0, rotate: -2 }}
              animate={
                decision
                  ? {
                      x: decision === "right" ? 580 : -440,
                      y: decision === "right" ? -90 : 160,
                      rotate: decision === "right" ? 17 : -23,
                      scale: decision === "right" ? 0.83 : 0.4,
                      opacity: 0,
                    }
                  : { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
              }
              transition={
                decision
                  ? { delay: 0.58, duration: 0.48, ease: "easeIn" }
                  : { duration: 0.35 }
              }
              aria-label={t(card.title)}
            >
              <span className="folder-tab">{t(ui[card.kind])}</span>
              <div className="document-inner">
                <div className="document-header">
                  <span className="document-classification">
                    {t(ui[card.kind])}
                  </span>
                  <span>
                    EO-{card.year}-{String(card.id).padStart(3, "0")}
                  </span>
                </div>
                <div className="advisor-row">
                  <Portrait index={advisor.portrait} />
                  <div>
                    <span>{t(advisor.role)}</span>
                    <strong>{t(advisor.name)}</strong>
                    <small>{t(ui.confidential)}</small>
                  </div>
                  <ExecutiveSeal />
                </div>
                <div className="document-rule" />
                <h2>{t(card.title)}</h2>
                <p className="dossier-body">
                  {t(card.body)
                    .split("|")
                    .map((part, index) =>
                      index % 2 === 1 ? <mark key={index}>{part}</mark> : part,
                    )}
                </p>
                <div className="document-signature">
                  <span>{t(ui.signature)}</span>
                  {(preview === "right" || decision === "right") && (
                    <Signature
                      animated={decision === "right"}
                      className={decision ? "" : "signature-preview"}
                    />
                  )}
                  <div className="signature-line" />
                  <div className="signature-caption">
                    <span>TONALD DRUMP</span>
                    <span>{card.year}</span>
                  </div>
                </div>
              </div>
              {decision && (
                <motion.div
                  className={`decision-stamp ${decision === "left" ? "stamp-destroyed" : ""}`}
                  initial={{ scale: 1.6, opacity: 0, rotate: -18 }}
                  animate={{ scale: 1, opacity: 0.88, rotate: -12 }}
                  transition={{ delay: 0.38, duration: 0.16 }}
                >
                  {t(
                    decision === "right"
                      ? ui.signed
                      : toilet
                        ? ui.flushed
                        : ui.shredded,
                  )}
                </motion.div>
              )}
            </motion.article>
          </AnimatePresence>
        </div>
        <div className="swipe-hint">
          <span />
          <MoveHorizontal size={14} />
          <span>{t(ui.swipe)}</span>
          <span />
        </div>
        <div className="decision-actions">
          <button
            className={`decision-button destroy-button ${preview === "left" ? "action-preview" : ""}`}
            onClick={() => onChoose("left")}
            onMouseEnter={() => !disabled && setPreview("left")}
            onMouseLeave={() => !decision && setPreview(null)}
            onFocus={() => !disabled && setPreview("left")}
            onBlur={() => !decision && setPreview(null)}
            disabled={disabled}
          >
            <div>
              <ArrowLeft size={18} />
              <strong>{t(toilet ? ui.flush : ui.shred)}</strong>
              <kbd>A</kbd>
            </div>
            <span>{t(card.left)}</span>
          </button>
          <button
            className={`decision-button sign-button ${preview === "right" ? "action-preview" : ""}`}
            onClick={() => onChoose("right")}
            onMouseEnter={() => !disabled && setPreview("right")}
            onMouseLeave={() => !decision && setPreview(null)}
            onFocus={() => !disabled && setPreview("right")}
            onBlur={() => !decision && setPreview(null)}
            disabled={disabled}
          >
            <div>
              <PenLine size={17} />
              <strong>{t(ui.sign)}</strong>
              <kbd>D</kbd>
              <ArrowRight size={18} />
            </div>
            <span>{t(card.right)}</span>
          </button>
        </div>
        <p className="balance-hint">{t(ui.survival)}</p>
      </div>
      <aside className="desk-right">
        <div className="approved-station">
          <div className="station-label">
            <span className="station-number">03</span>
            <h2>{t(ui.outbox)}</h2>
          </div>
          <button
            className={`tray-button ${preview === "right" ? "station-hover" : ""}`}
            onClick={() => onChoose("right")}
            onMouseEnter={() => !disabled && setPreview("right")}
            onMouseLeave={() => !decision && setPreview(null)}
            onFocus={() => !disabled && setPreview("right")}
            onBlur={() => !decision && setPreview(null)}
            disabled={disabled}
            aria-label={`${t(ui.sign)}: ${t(card.right)}`}
          >
            <ApprovedTray
              documentLabel={t(ui.executive)}
              count={totalSigned}
              active={decision === "right"}
            />
            <span className="brass-nameplate">{t(ui.approved)}</span>
          </button>
          <p className="station-hint">{t(ui.outboxHint)}</p>
        </div>
        <div className="wire-clipping">
          <div className="wire-tape" />
          <div className="wire-heading">
            <span>EST. 2017</span>
            <span>{t(ui.liveWire)}</span>
          </div>
          <h2>{t(ui.wire)}</h2>
          <p className="wire-motto">{t(ui.wireSub)}</p>
          <div className="wire-stories" aria-live="polite">
            {wire.length === 0 ? (
              <div className="wire-story">
                <span>2017 · WASHINGTON, D.C.</span>
                <h3>{t(ui.openingNews)}</h3>
              </div>
            ) : (
              wire.map((item, index) => (
                <div className="wire-story" key={`${item.kind}-${index}`}>
                  <span>
                    {item.kind === "card"
                      ? cards[item.cardId - 1].year
                      : cards[game.turn - 1].year}{" "}
                    · WASHINGTON, D.C.
                  </span>
                  <h3>
                    {t(
                      item.kind === "card"
                        ? item.direction === "right"
                          ? cards[item.cardId - 1].newsRight
                          : cards[item.cardId - 1].newsLeft
                        : item.won
                          ? encounters[item.id].newsWin
                          : encounters[item.id].newsLoss,
                    )}
                  </h3>
                </div>
              ))
            )}
          </div>
          <button className="wire-archive" onClick={onArchive}>
            {t(ui.archive)}
            <ArrowUpRight size={13} />
          </button>
        </div>
      </aside>
    </section>
  );
}
