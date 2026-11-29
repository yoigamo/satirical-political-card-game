import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  Globe2,
  Landmark,
  LockKeyhole,
  Newspaper as NewspaperIcon,
  PenLine,
  Scissors,
  Search,
  Shield,
  Swords,
  Toilet,
  Trophy,
  Tv,
  X,
} from "lucide-react";
import {
  advisors,
  cards,
  encounters,
  endings,
  legacies,
  tacticCues,
  ui,
  type Language,
  type Text,
} from "../game/data";
import {
  pillarKeys,
  type Archive,
  type EncounterState,
  type EndingRecord,
} from "../game/engine";
import { ExecutiveSeal, Portrait } from "./DeskArt";

let openModalCount = 0;
let savedBodyOverflow = "";

export function ModalFrame({
  children,
  onClose,
  className = "",
  label,
  closeLabel = "Close",
}: {
  children: ReactNode;
  onClose?: () => void;
  className?: string;
  label: string;
  closeLabel?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    if (openModalCount === 0) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    openModalCount++;
    const timer = window.setTimeout(() => ref.current?.focus(), 50);
    return () => {
      window.clearTimeout(timer);
      openModalCount--;
      if (openModalCount === 0)
        document.body.style.overflow = savedBodyOverflow;
      before?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <motion.section
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`paper-modal ${className}`}
        initial={{ y: 35, rotate: -1, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.24 }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = ref.current?.querySelectorAll<HTMLElement>(
            'button:not(:disabled), input, [tabindex="0"]',
          );
          if (!items?.length) return;
          const first = items[0];
          const last = items[items.length - 1];
          if (
            event.shiftKey &&
            (document.activeElement === first ||
              document.activeElement === ref.current)
          ) {
            event.preventDefault();
            last.focus();
          } else if (
            !event.shiftKey &&
            (document.activeElement === last ||
              document.activeElement === ref.current)
          ) {
            event.preventDefault();
            first.focus();
          }
        }}
      >
        {onClose && (
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X size={22} />
          </button>
        )}
        {children}
      </motion.section>
    </motion.div>
  );
}

export function Help({
  language,
  onClose,
}: {
  language: Language;
  onClose: () => void;
}) {
  const t = (value: Text) => value[language];
  const sections = [
    { icon: Shield, title: ui.helpBalance, body: ui.helpBalanceBody },
    { icon: PenLine, title: ui.helpSwipe, body: ui.helpSwipeBody },
    { icon: Swords, title: ui.helpShowdown, body: ui.helpShowdownBody },
    { icon: Landmark, title: ui.helpTerm, body: ui.helpTermBody },
  ];
  return (
    <ModalFrame
      label={t(ui.howTo)}
      closeLabel={t(ui.close)}
      onClose={onClose}
      className="help-modal"
    >
      <p className="eyebrow ink-red">{t(ui.confidential)}</p>
      <h2>{t(ui.helpTitle)}</h2>
      <p className="modal-intro">{t(ui.helpIntro)}</p>
      <div className="help-sections">
        {sections.map((section, index) => (
          <div className="help-section" key={index}>
            <span className="help-number">0{index + 1}</span>
            <div>
              <h3>
                <section.icon size={16} />
                {t(section.title)}
              </h3>
              <p>{t(section.body)}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="button button-red full-width" onClick={onClose}>
        {t(ui.understood)}
        <Check size={18} />
      </button>
    </ModalFrame>
  );
}

function LegacyIcon({ name, size = 23 }: { name: string; size?: number }) {
  const Icon =
    name === "pen"
      ? PenLine
      : name === "shred"
        ? Scissors
        : name === "toilet"
          ? Toilet
          : name === "globe"
            ? Globe2
            : name === "press"
              ? NewspaperIcon
              : name === "tv"
                ? Tv
                : name === "money"
                  ? Landmark
                  : name === "constitution"
                    ? FileText
                    : name === "trophy"
                      ? Trophy
                      : Shield;
  return <Icon size={size} strokeWidth={1.6} />;
}

export function Newspaper({
  record,
  language,
}: {
  record: EndingRecord;
  language: Language;
}) {
  const t = (value: Text) => value[language];
  const ending = endings[record.id];
  const card = cards[Math.min(record.turn - 1, 17)];
  const success = record.id === "retire" || record.id === "victory";
  return (
    <article className="ending-newspaper">
      <div className="newspaper-topline">
        <span>{t(ui.breaking)}</span>
        <span>VOL. XLVII · {card.year}</span>
      </div>
      <div className="newspaper-masthead">
        <span className="masthead-star">✦</span>
        <h2>{t(ui.wire)}</h2>
        <span className="masthead-star">✦</span>
      </div>
      <div className="newspaper-dateline">
        <span>WASHINGTON, D.C.</span>
        <span>{t(ui.wireSub)}</span>
        <span>
          {t(ui.turn)} {record.turn}/18
        </span>
      </div>
      <p className="ending-kicker">{t(ending.label)}</p>
      <h1 className="ending-headline">{t(ending.headline)}</h1>
      <div className="ending-story">
        <div className="ending-illustration">
          <Portrait index={6} />
          <div className={`ending-seal ${success ? "seal-gold" : ""}`}>
            <ExecutiveSeal />
          </div>
        </div>
        <div>
          <p className="story-lead">{t(ending.body)}</p>
          <p className="ending-byline">
            {t(ui.endOffice)}
            <br />
            {t(ui.term)}{" "}
            {record.turn <= 6 ? "I" : record.turn <= 12 ? "II" : "III"} ·{" "}
            {card.year}
          </p>
        </div>
      </div>
      <div className="final-balance">
        <p className="eyebrow">{t(ui.finalBalance)}</p>
        <div>
          {pillarKeys.map((key) => (
            <span key={key}>
              <span>{t(ui[key])}</span>
              <strong
                className={
                  record.pillars[key] <= 0 || record.pillars[key] >= 100
                    ? "ink-red"
                    : ""
                }
              >
                {record.pillars[key]}
              </strong>
            </span>
          ))}
        </div>
      </div>
      <p className="newspaper-footer">
        {record.turn} {t(ui.decisions)}. {t(ui.fiction)}
      </p>
    </article>
  );
}

export function ArchiveModal({
  archive,
  language,
  onClose,
}: {
  archive: Archive;
  language: Language;
  onClose: () => void;
}) {
  const t = (value: Text) => value[language];
  const [tab, setTab] = useState<"dossiers" | "legacies" | "frontPages">(
    "dossiers",
  );
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const [page, setPage] = useState<EndingRecord | null>(null);
  const records = archive.decisions
    .slice()
    .reverse()
    .filter((item) => {
      const card = cards[item.cardId - 1];
      return `${t(card.title)} ${t(card.body)} ${card.year}`
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase());
    });
  return (
    <ModalFrame
      label={t(ui.archive)}
      closeLabel={t(ui.close)}
      onClose={onClose}
      className="archive-modal"
    >
      <div className="archive-heading">
        <div>
          <p className="eyebrow ink-red">{t(ui.record)}</p>
          <h2>{t(ui.archive)}</h2>
        </div>
        <ExecutiveSeal />
      </div>
      <p className="modal-intro">{t(ui.archiveDescription)}</p>
      <div className="archive-tabs" role="tablist">
        {(["dossiers", "legacies", "frontPages"] as const).map((key) => (
          <button
            key={key}
            role="tab"
            aria-selected={tab === key}
            className={tab === key ? "active" : ""}
            onClick={() => {
              setTab(key);
              setPage(null);
            }}
          >
            {t(ui[key])}
            <span>
              {key === "dossiers"
                ? archive.decisions.length
                : key === "legacies"
                  ? `${archive.legacies.length}/${legacies.length}`
                  : archive.endings.length}
            </span>
          </button>
        ))}
      </div>
      <div className="archive-content">
        {tab === "dossiers" && (
          <>
            <label className="archive-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t(ui.search)}
                aria-label={t(ui.search)}
              />
            </label>
            {records.length === 0 && <EmptyState label={t(ui.emptyArchive)} />}
            {records.map((record, index) => {
              const card = cards[record.cardId - 1];
              const advisor = advisors[card.advisor];
              return (
                <div
                  className="archive-record"
                  key={`${record.runId}-${record.cardId}`}
                >
                  <button
                    className="record-toggle"
                    aria-expanded={expanded === index}
                    onClick={() =>
                      setExpanded(expanded === index ? null : index)
                    }
                  >
                    <span className="record-number">
                      {String(record.cardId).padStart(2, "0")}
                    </span>
                    <span>
                      <small>
                        {card.year} · {t(advisor.role)}
                      </small>
                      <strong>{t(card.title)}</strong>
                    </span>
                    <span
                      className={`record-stamp ${record.direction === "right" ? "approved-ink" : ""}`}
                    >
                      {t(
                        record.mode === "sign"
                          ? ui.signed
                          : record.mode === "flush"
                            ? ui.flushed
                            : ui.shredded,
                      )}
                    </span>
                    <ChevronDown
                      size={16}
                      className={expanded === index ? "rotated" : ""}
                    />
                  </button>
                  <AnimatePresence>
                    {expanded === index && (
                      <motion.div
                        className="record-detail"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p>{t(card.body).split("|").join("")}</p>
                        <strong>
                          {t(
                            record.direction === "right"
                              ? card.right
                              : card.left,
                          )}
                        </strong>
                        <p className="record-headline">
                          {t(
                            record.direction === "right"
                              ? card.newsRight
                              : card.newsLeft,
                          )}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </>
        )}
        {tab === "legacies" && (
          <div className="legacy-list">
            {legacies.map((legacy) => {
              const unlocked = archive.legacies.includes(legacy.id);
              const secret = legacy.id === "flush" && !unlocked;
              return (
                <div
                  className={`legacy-item ${unlocked ? "unlocked" : ""}`}
                  key={legacy.id}
                >
                  <span className="legacy-icon">
                    {unlocked ? (
                      <LegacyIcon name={legacy.icon} />
                    ) : (
                      <LockKeyhole size={20} />
                    )}
                  </span>
                  <div>
                    <h3>{t(secret ? ui.secretLegacyTitle : legacy.title)}</h3>
                    <p>
                      {t(secret ? ui.secretLegacyBody : legacy.description)}
                    </p>
                    <small>
                      {unlocked ? t(ui.record) : t(ui.lockedLegacy)}
                    </small>
                  </div>
                  {unlocked && <Check size={16} />}
                </div>
              );
            })}
          </div>
        )}
        {tab === "frontPages" &&
          (page ? (
            <>
              <button
                className="text-button archive-back"
                onClick={() => setPage(null)}
              >
                ← {t(ui.frontPages)}
              </button>
              <Newspaper record={page} language={language} />
            </>
          ) : (
            <>
              {archive.endings.length === 0 && (
                <EmptyState label={t(ui.emptyArchive)} />
              )}
              {archive.endings
                .slice()
                .reverse()
                .map((record) => (
                  <button
                    className="frontpage-record"
                    key={`${record.runId}-${record.at}`}
                    onClick={() => setPage(record)}
                  >
                    <NewspaperIcon size={28} />
                    <span>
                      <small>
                        {t(endings[record.id].label)} ·{" "}
                        {cards[record.turn - 1].year}
                      </small>
                      <strong>{t(endings[record.id].headline)}</strong>
                    </span>
                    <ArrowUpRight size={22} />
                  </button>
                ))}
            </>
          ))}
      </div>
      <p className="archive-save-note">{t(ui.saved)}</p>
    </ModalFrame>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="empty-state">
      <FileText size={36} strokeWidth={1} />
      <p>{label}</p>
    </div>
  );
}

export function Showdown({
  state,
  language,
  onChoose,
  onNext,
}: {
  state: EncounterState;
  language: Language;
  onChoose: (tactic: number) => void;
  onNext: () => void;
}) {
  const t = (value: Text) => value[language];
  const encounter = encounters[state.id];
  const complete = state.player >= 2 || state.opponent >= 2;
  const won = state.player >= 2;
  const tactics = [ui.attack, ui.deflect, ui.factCheck];
  const hints = [ui.beatsDeflect, ui.beatsFacts, ui.beatsAttack];
  const icons = [Swords, ArrowUpRight, Search];
  const enemy =
    encounter.sequence[(state.round - 1) % encounter.sequence.length];
  return (
    <ModalFrame label={t(encounter.title)} className="showdown-modal">
      <div className="showdown-topline">
        <p className="eyebrow">{t(ui.showdown)}</p>
        <Swords size={21} />
      </div>
      <h2>{t(encounter.title)}</h2>
      <p className="modal-intro">{t(encounter.description)}</p>
      <div className="showdown-score">
        <div>
          <span>{t(ui.you)}</span>
          <div>
            {[0, 1].map((index) => (
              <i className={state.player > index ? "won" : ""} key={index} />
            ))}
          </div>
        </div>
        <span className="score-versus">VS.</span>
        <div>
          <span>{t(encounter.opponent)}</span>
          <div>
            {[0, 1].map((index) => (
              <i className={state.opponent > index ? "won" : ""} key={index} />
            ))}
          </div>
        </div>
      </div>
      <p className="best-of">
        {t(ui.bestOf)} · {t(ui.round)} {state.round}
      </p>
      <div className="showdown-rival">
        <Portrait index={encounter.portrait} />
        <div>
          <p className="eyebrow ink-red">{t(ui.opponentTell)}</p>
          <p>{t(tacticCues[enemy])}</p>
        </div>
      </div>
      {!complete && (
        <div className="tactic-options">
          {tactics.map((tactic, index) => {
            const Icon = icons[index];
            return (
              <button
                key={index}
                onClick={() => onChoose(index)}
                disabled={!!state.last}
                className={state.last?.player === index ? "selected" : ""}
              >
                <kbd>{index + 1}</kbd>
                <Icon size={24} strokeWidth={1.5} />
                <strong>{t(tactic)}</strong>
                <small>{t(hints[index])}</small>
              </button>
            );
          })}
        </div>
      )}
      {state.last && (
        <motion.div
          role="status"
          className={`round-result ${complete ? "encounter-complete" : ""}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>
            {t(
              complete
                ? won
                  ? ui.showdownWin
                  : ui.showdownLoss
                : state.last.result === "win"
                  ? ui.roundWin
                  : state.last.result === "loss"
                    ? ui.roundLoss
                    : ui.roundTie,
            )}
          </h3>
          <p>
            {complete
              ? t(won ? ui.showdownWinBody : ui.showdownLossBody)
              : `${t(ui.you)}: ${t(tactics[state.last.player])} / ${t(ui.opponent)}: ${t(tactics[state.last.opponent])}`}
          </p>
          <button className="button button-red full-width" onClick={onNext}>
            {t(complete ? ui.returnDesk : ui.nextRound)}
            <ArrowRight size={17} />
          </button>
        </motion.div>
      )}
      {!state.last && (
        <p className="showdown-hint">
          1 / 2 / 3 <ChevronRight size={12} /> {t(ui.decisionRequired)}
        </p>
      )}
    </ModalFrame>
  );
}

export function LegacyToast({
  id,
  language,
}: {
  id: string;
  language: Language;
}) {
  const legacy = legacies.find((item) => item.id === id);
  if (!legacy) return null;
  return (
    <motion.div
      role="status"
      className="legacy-toast"
      initial={{ y: 70, opacity: 0, rotate: -3 }}
      animate={{ y: 0, opacity: 1, rotate: -1 }}
      exit={{ y: 30, opacity: 0 }}
    >
      <LegacyIcon name={legacy.icon} size={27} />
      <div>
        <small>{ui.legacyUnlocked[language]}</small>
        <strong>{legacy.title[language]}</strong>
      </div>
      <Check size={17} />
    </motion.div>
  );
}
