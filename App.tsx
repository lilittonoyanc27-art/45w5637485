import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Flame,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Minus,
  Music,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Square,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BONUS_DEFS,
  BonusKey,
  CompetitionMode,
  GAME_BY_ID,
  GAMES_CATALOG,
  INITIAL_BONUSES,
  MODE_DEFS,
  PlayerId,
  PlayerStats,
  PlayerTimerState,
  RoundRecord,
  TeacherAnswerPayload,
  TIME_PRESETS,
} from './types';
import { ArmenianProvider, EsBtnLabel, EsText, useArmenian } from './i18n';
import { soundEngine, speakSpanish, useSpanishVoice } from './audio';
import { GayaneAvatar, RazmikAvatar } from './scenes';
import { ActiveGameRenderer } from './gamesPart3';
import {
  ConfettiOverlay,
  CountdownOverlay,
  FinalResultsModal,
  GamePickerModal,
  ResetConfirmModal,
  TeacherPrivateModal,
} from './modals';

const STORAGE_KEY = 'duelo_campeones_rg_v1';

function createInitialStats(): PlayerStats {
  return {
    points: 0,
    roundWins: 0,
    correctCount: 0,
    responseTimesMs: [],
    gamePoints: {},
    bonuses: { ...INITIAL_BONUSES },
  };
}

function createTimer(durationSec: number): PlayerTimerState {
  return {
    durationSec,
    remainingMs: durationSec * 1000,
    running: false,
    finished: false,
    expired: false,
    frozenUntil: 0,
    completedElapsedMs: null,
  };
}

function formatTimer(ms: number): string {
  const clamped = Math.max(0, ms);
  const totalSec = Math.floor(clamped / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const cs = Math.floor((clamped % 1000) / 10);
  const mm = mins > 0 ? `${String(mins).padStart(2, '0')}:` : '';
  return `${mm}${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function shuffleIds(ids: number[]): number[] {
  const copy = [...ids];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQueueForMode(mode: CompetitionMode, preferredFirst?: number): number[] {
  const allIds = GAMES_CATALOG.map((g) => g.id);
  if (mode === 'torneo') {
    const rest = shuffleIds(allIds.filter((id) => id !== 30));
    return [...rest, 30];
  }
  if (mode === 'rapida') return shuffleIds(allIds.filter((id) => id !== 30)).slice(0, 4).concat(30);
  if (mode === 'competicion10') return shuffleIds(allIds.filter((id) => id !== 30)).slice(0, 9).concat(30);
  if (mode === 'competicion20') return shuffleIds(allIds.filter((id) => id !== 30)).slice(0, 19).concat(30);
  if (mode === 'duelo') return [preferredFirst || 11];
  return [preferredFirst || 11];
}

interface PersistedState {
  mode: CompetitionMode;
  queue: number[];
  queueIndex: number;
  currentGameId: number;
  players: Record<PlayerId, PlayerStats>;
  history: RoundRecord[];
  usedPool: Record<number, string[]>;
}

function loadPersisted(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed || !parsed.players || !parsed.players.razmik || !parsed.players.gayane) return null;
    return parsed;
  } catch {
    return null;
  }
}

/* ============================================================================
   PLAYER SIDE PANEL (SYMMETRIC FOR RAZMIK & GAYANE)
   ============================================================================ */
function PlayerPanel({
  playerId,
  stats,
  timer,
  roundPoints,
  isActive,
  shieldActive,
  doubleActive,
  onSelectPlayer,
  onStart,
  onPause,
  onResume,
  onStop,
  onReset,
  onChangeDuration,
  onUseBonus,
}: {
  playerId: PlayerId;
  stats: PlayerStats;
  timer: PlayerTimerState;
  roundPoints: number;
  isActive: boolean;
  shieldActive: boolean;
  doubleActive: boolean;
  onSelectPlayer: () => void;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onReset: () => void;
  onChangeDuration: (sec: number) => void;
  onUseBonus: (key: BonusKey) => void;
}) {
  const isRazmik = playerId === 'razmik';
  const now = Date.now();
  const isFrozen = timer.frozenUntil > now;
  const pct = Math.max(0, Math.min(100, (timer.remainingMs / Math.max(1000, timer.durationSec * 1000)) * 100));
  const lastFive = timer.running && timer.remainingMs > 0 && timer.remainingMs <= 5000;

  return (
    <aside
      onClick={onSelectPlayer}
      className={`rounded-2xl bg-white border-2 transition-all p-4 flex flex-col gap-3.5 shadow-sm cursor-pointer ${
        isRazmik
          ? isActive
            ? 'border-orange-500 ring-4 ring-orange-200/70'
            : 'border-orange-200/80 hover:border-orange-300'
          : isActive
          ? 'border-pink-500 ring-4 ring-pink-200/70'
          : 'border-pink-200/80 hover:border-pink-300'
      }`}
    >
      {/* Header: Avatar + Name + Turn badge */}
      <div className="flex items-center gap-3">
        {isRazmik ? <RazmikAvatar size={64} active={isActive} /> : <GayaneAvatar size={64} active={isActive} />}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-lg">{isRazmik ? '⚽' : '🌸'}</span>
            <h2 className={`text-lg font-black truncate ${isRazmik ? 'text-orange-700' : 'text-pink-700'}`}>
              {isRazmik ? 'Razmik' : 'Gayane'}
            </h2>
          </div>
          <div className={`text-xs font-bold ${isRazmik ? 'text-orange-600' : 'text-pink-600'}`}>
            <EsText
              es={isRazmik ? 'Equipo Naranja' : 'Equipo Rosa'}
              hy={isRazmik ? 'Նարնջագույն թիմ' : 'Վարդագույն թիմ'}
              inline
            />
          </div>
          {isActive && (
            <div
              className={`mt-1 inline-block text-[11px] font-extrabold px-2 py-0.5 rounded-md ${
                isRazmik ? 'bg-orange-100 text-orange-800' : 'bg-pink-100 text-pink-800'
              }`}
            >
              <EsText es="En turno ahora" hy="Հիմա խաղում է" inline />
            </div>
          )}
        </div>
      </div>

      {/* Score & Wins Grid */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className={`rounded-xl p-2 border ${isRazmik ? 'bg-orange-50/70 border-orange-200' : 'bg-pink-50/70 border-pink-200'}`}>
          <div className="text-2xl font-black font-mono text-[#0F2544] leading-none">{stats.points}</div>
          <div className="text-xs font-bold text-slate-500 mt-1">
            <EsText es="Puntos" hy="Միավոր" inline />
          </div>
        </div>
        <div className="rounded-xl p-2 bg-sky-50/70 border border-sky-200">
          <div className="text-2xl font-black font-mono text-[#0F2544] leading-none">{stats.roundWins}</div>
          <div className="text-xs font-bold text-slate-500 mt-1">
            <EsText es="Victorias" hy="Հաղթանակ" inline />
          </div>
        </div>
        <div className="rounded-xl p-2 bg-emerald-50/70 border border-emerald-200">
          <div className="text-2xl font-black font-mono text-emerald-700 leading-none">+{roundPoints}</div>
          <div className="text-xs font-bold text-slate-500 mt-1">
            <EsText es="Ronda" hy="Փուլ" inline />
          </div>
        </div>
      </div>

      {/* Independent Player Timer */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`rounded-xl border-2 p-3 space-y-2.5 transition-all ${
          timer.expired
            ? 'bg-rose-50 border-rose-400 animate-shake-box'
            : lastFive
            ? 'bg-amber-50 border-rose-400'
            : isFrozen
            ? 'bg-cyan-50 border-cyan-400'
            : 'bg-slate-50 border-sky-100'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <EsText es="Temporizador" hy="Ժամաչափ" inline />
          </span>
          {isFrozen && (
            <span className="text-[11px] font-extrabold text-cyan-700">
              ❄️ <EsText es="Congelado" hy="Սառեցված" inline />
            </span>
          )}
          {timer.completedElapsedMs !== null && !timer.running && (
            <span className="text-[11px] font-bold font-mono text-emerald-700">
              ✓ {(timer.completedElapsedMs / 1000).toFixed(2)}s
            </span>
          )}
        </div>

        <div
          className={`text-3xl font-black font-mono text-center tracking-tight ${
            timer.expired || lastFive ? 'text-rose-600' : isFrozen ? 'text-cyan-700' : 'text-[#0F2544]'
          }`}
        >
          {formatTimer(timer.remainingMs)}
        </div>

        {timer.expired && (
          <div className="text-center text-xs font-extrabold text-rose-600">
            ⏰ <EsText es="¡Tiempo terminado!" hy="Ժամանակն ավարտվեց։" inline />
          </div>
        )}

        <div className="h-2 bg-white rounded-full overflow-hidden border border-slate-200">
          <div
            className={`h-full transition-all duration-100 ${
              timer.expired || lastFive
                ? 'bg-rose-500'
                : isFrozen
                ? 'bg-cyan-400'
                : isRazmik
                ? 'bg-orange-500'
                : 'bg-pink-500'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Individual Timer Controls */}
        <div className="grid grid-cols-2 gap-1.5">
          {!timer.running ? (
            timer.remainingMs < timer.durationSec * 1000 && timer.remainingMs > 0 && !timer.finished ? (
              <button
                type="button"
                onClick={onResume}
                className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1"
              >
                <Play className="w-3.5 h-3.5" />
                <EsBtnLabel es="Continuar" hy="Շարունակել" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onStart}
                className={`py-1.5 px-2 rounded-lg text-white font-bold text-xs flex items-center justify-center gap-1 ${
                  isRazmik ? 'bg-orange-500 hover:bg-orange-600' : 'bg-pink-500 hover:bg-pink-600'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <EsBtnLabel es="Empezar" hy="Սկսել" />
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={onPause}
              className="py-1.5 px-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center justify-center gap-1"
            >
              <Pause className="w-3.5 h-3.5" />
              <EsBtnLabel es="Pausar" hy="Դադար" />
            </button>
          )}
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={onStop}
              title="Detener"
              className="py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[#0F2544] font-bold text-xs flex items-center justify-center"
            >
              <Square className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onReset}
              title="Reiniciar"
              className="py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[#0F2544] font-bold text-xs flex items-center justify-center"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Manual Time Presets */}
        <div className="flex flex-wrap gap-1 pt-0.5">
          {TIME_PRESETS.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => onChangeDuration(sec)}
              className={`px-2 py-0.5 rounded-md text-xs font-extrabold font-mono border transition-colors ${
                timer.durationSec === sec
                  ? isRazmik
                    ? 'bg-orange-500 text-white border-orange-500'
                    : 'bg-pink-500 text-white border-pink-500'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-sky-300'
              }`}
            >
              {sec}s
            </button>
          ))}
        </div>
      </div>

      {/* Active Buff Indicators */}
      {(shieldActive || doubleActive) && (
        <div className="flex flex-wrap gap-1.5">
          {shieldActive && (
            <div className="text-[11px] font-extrabold bg-emerald-50 border border-emerald-300 text-emerald-800 px-2 py-1 rounded-lg">
              🛡️ <EsText es="Escudo activo" hy="Վահանը ակտիվ է" inline />
            </div>
          )}
          {doubleActive && (
            <div className="text-[11px] font-extrabold bg-amber-50 border border-amber-300 text-amber-800 px-2 py-1 rounded-lg">
              💎 <EsText es="Doble punto ×2" hy="Կրկնակի միավոր ×2" inline />
            </div>
          )}
        </div>
      )}

      {/* 7 Special Bonuses */}
      <div onClick={(e) => e.stopPropagation()} className="space-y-1.5">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
          ✨ <EsText es="Bonos especiales" hy="Հատուկ բոնուսներ" inline />
        </div>
        <div className="grid grid-cols-1 gap-1.5">
          {BONUS_DEFS.map((b) => {
            const count = stats.bonuses[b.key] || 0;
            return (
              <button
                key={b.key}
                type="button"
                disabled={count <= 0}
                onClick={() => onUseBonus(b.key)}
                title={`${b.descEs} — ${b.descHy}`}
                className={`w-full px-2.5 py-1.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-all ${
                  count > 0
                    ? isRazmik
                      ? 'bg-white border-orange-200 hover:bg-orange-50 hover:border-orange-400'
                      : 'bg-white border-pink-200 hover:bg-pink-50 hover:border-pink-400'
                    : 'bg-slate-50 border-slate-100 opacity-45 cursor-not-allowed'
                }`}
              >
                <span className="flex items-center gap-1.5 text-xs font-bold text-[#0F2544] min-w-0">
                  <span className="text-sm shrink-0">{b.emoji}</span>
                  <EsBtnLabel es={b.nameEs} hy={b.nameHy} className="items-start" />
                </span>
                <span
                  className={`text-[11px] font-black font-mono px-1.5 py-0.5 rounded-md ${
                    count > 0 ? 'bg-sky-100 text-sky-900' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  ×{count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

/* ============================================================================
   MAIN GAME SHOW APPLICATION SHELL
   ============================================================================ */
function DueloAppInner() {
  const { showAllHy, toggleAllHy } = useArmenian();
  const initialSaved = useMemo(() => loadPersisted(), []);

  const [mode, setMode] = useState<CompetitionMode>(initialSaved?.mode || 'competicion10');
  const [queue, setQueue] = useState<number[]>(initialSaved?.queue || buildQueueForMode('competicion10'));
  const [queueIndex, setQueueIndex] = useState<number>(initialSaved?.queueIndex || 0);
  const [currentGameId, setCurrentGameId] = useState<number>(initialSaved?.currentGameId || 11);
  const [players, setPlayers] = useState<Record<PlayerId, PlayerStats>>(
    initialSaved?.players || { razmik: createInitialStats(), gayane: createInitialStats() }
  );
  const [history, setHistory] = useState<RoundRecord[]>(initialSaved?.history || []);
  const [usedPool, setUsedPool] = useState<Record<number, string[]>>(initialSaved?.usedPool || {});

  const currentMeta = GAME_BY_ID[currentGameId] || GAMES_CATALOG[0];

  const [activePlayer, setActivePlayer] = useState<PlayerId>('razmik');
  const [timers, setTimers] = useState<Record<PlayerId, PlayerTimerState>>(() => ({
    razmik: createTimer(currentMeta.defaultSeconds),
    gayane: createTimer(currentMeta.defaultSeconds),
  }));
  const [roundPoints, setRoundPoints] = useState<Record<PlayerId, number>>({ razmik: 0, gayane: 0 });
  const [roundResetNonce, setRoundResetNonce] = useState(0);

  // Answer & Teacher Controls
  const [showAnswer, setShowAnswer] = useState(false);
  const [answerPenaltyActive, setAnswerPenaltyActive] = useState(false);
  const [teacherAnswer, setTeacherAnswer] = useState<TeacherAnswerPayload | null>(null);
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);

  // Active Turn Buffs
  const [shieldActive, setShieldActive] = useState<Record<PlayerId, boolean>>({ razmik: false, gayane: false });
  const [doubleActive, setDoubleActive] = useState<Record<PlayerId, boolean>>({ razmik: false, gayane: false });

  // Teacher Action Signals
  const [nextSignal, setNextSignal] = useState(0);
  const [hintSignal, setHintSignal] = useState(0);
  const [swapSignal, setSwapSignal] = useState(0);
  const [acceptSignal, setAcceptSignal] = useState(0);

  // Modals & Overlays
  const [pickerOpen, setPickerOpen] = useState(false);
  const [finalOpen, setFinalOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [confetti, setConfetti] = useState(false);
  const [toast, setToast] = useState<{ es: string; hy: string; tone: 'ok' | 'info' | 'warn' } | null>(null);

  // Audio & Fullscreen State
  const [musicOn, setMusicOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const voice = useSpanishVoice();
  const lastWarnSecRef = useRef<Record<PlayerId, number>>({ razmik: 6, gayane: 6 });
  const countdownTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((es: string, hy: string, tone: 'ok' | 'info' | 'warn' = 'info') => {
    setToast({ es, hy, tone });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const triggerConfetti = useCallback(() => {
    setConfetti(true);
    window.setTimeout(() => setConfetti(false), 2600);
  }, []);

  // Persist tournament state automatically
  useEffect(() => {
    try {
      const data: PersistedState = {
        mode,
        queue,
        queueIndex,
        currentGameId,
        players,
        history,
        usedPool,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota errors
    }
  }, [mode, queue, queueIndex, currentGameId, players, history, usedPool]);

  // Listen to fullscreen state
  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // High-precision Timer Loop (40ms tick)
  useEffect(() => {
    const interval = window.setInterval(() => {
      const now = Date.now();
      setTimers((prev) => {
        let changed = false;
        const next = { ...prev };
        (['razmik', 'gayane'] as PlayerId[]).forEach((pid) => {
          const t = prev[pid];
          if (!t.running) return;
          if (t.frozenUntil > now) return;
          changed = true;
          const newRem = Math.max(0, t.remainingMs - 40);
          const secLeft = Math.ceil(newRem / 1000);
          if (secLeft <= 5 && secLeft >= 1 && secLeft < lastWarnSecRef.current[pid]) {
            lastWarnSecRef.current[pid] = secLeft;
            soundEngine.playWarningTick();
          }
          if (newRem <= 0) {
            soundEngine.playTimeUp();
            next[pid] = {
              ...t,
              remainingMs: 0,
              running: false,
              finished: true,
              expired: true,
              completedElapsedMs: t.durationSec * 1000,
            };
          } else {
            next[pid] = { ...t, remainingMs: newRem };
          }
        });
        return changed ? next : prev;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const startTimerForPlayer = useCallback(
    (pid: PlayerId, skipCountdown = false) => {
      setActivePlayer(pid);
      if (countdownTimerRef.current) {
        window.clearTimeout(countdownTimerRef.current);
        countdownTimerRef.current = null;
      }

      const beginNow = () => {
        setCountdown(null);
        lastWarnSecRef.current[pid] = 6;
        setTimers((prev) => {
          const other: PlayerId = pid === 'razmik' ? 'gayane' : 'razmik';
          const cur = prev[pid];
          const needsRefill = cur.remainingMs <= 0 || cur.expired;
          return {
            ...prev,
            [other]: { ...prev[other], running: false },
            [pid]: {
              ...cur,
              remainingMs: needsRefill ? cur.durationSec * 1000 : cur.remainingMs,
              running: true,
              finished: false,
              expired: false,
            },
          };
        });
      };

      if (skipCountdown) {
        beginNow();
        return;
      }

      // 3, 2, 1, ¡YA!
      let step = 3;
      setCountdown(step);
      soundEngine.playCountdown(step);
      const tick = () => {
        step -= 1;
        if (step > 0) {
          setCountdown(step);
          soundEngine.playCountdown(step);
          countdownTimerRef.current = window.setTimeout(tick, 680);
        } else if (step === 0) {
          setCountdown(0);
          soundEngine.playCountdown(0);
          countdownTimerRef.current = window.setTimeout(beginNow, 450);
        }
      };
      countdownTimerRef.current = window.setTimeout(tick, 680);
    },
    []
  );

  const pauseTimerForPlayer = useCallback((pid: PlayerId) => {
    setTimers((prev) => ({
      ...prev,
      [pid]: { ...prev[pid], running: false },
    }));
  }, []);

  const resumeTimerForPlayer = useCallback((pid: PlayerId) => {
    setActivePlayer(pid);
    setTimers((prev) => {
      const other: PlayerId = pid === 'razmik' ? 'gayane' : 'razmik';
      return {
        ...prev,
        [other]: { ...prev[other], running: false },
        [pid]: { ...prev[pid], running: prev[pid].remainingMs > 0 },
      };
    });
  }, []);

  const stopTimerForPlayer = useCallback((pid: PlayerId) => {
    setTimers((prev) => {
      const cur = prev[pid];
      const elapsed = Math.max(0, cur.durationSec * 1000 - cur.remainingMs);
      return {
        ...prev,
        [pid]: {
          ...cur,
          running: false,
          finished: true,
          completedElapsedMs: elapsed > 0 ? elapsed : cur.completedElapsedMs,
        },
      };
    });
  }, []);

  const resetTimerForPlayer = useCallback(
    (pid: PlayerId, customSec?: number) => {
      const sec = customSec ?? timers[pid].durationSec;
      lastWarnSecRef.current[pid] = 6;
      setTimers((prev) => ({
        ...prev,
        [pid]: createTimer(sec),
      }));
    },
    [timers]
  );

  const changeDurationForPlayer = useCallback((pid: PlayerId, sec: number) => {
    soundEngine.playClick();
    lastWarnSecRef.current[pid] = 6;
    setTimers((prev) => ({
      ...prev,
      [pid]: createTimer(sec),
    }));
  }, []);

  const switchGame = useCallback(
    (newGameId: number, resetRoundPts = true) => {
      const meta = GAME_BY_ID[newGameId] || GAMES_CATALOG[0];
      setCurrentGameId(meta.id);
      setTimers({
        razmik: createTimer(meta.defaultSeconds),
        gayane: createTimer(meta.defaultSeconds),
      });
      lastWarnSecRef.current = { razmik: 6, gayane: 6 };
      if (resetRoundPts) {
        setRoundPoints({ razmik: 0, gayane: 0 });
      }
      setShowAnswer(false);
      setAnswerPenaltyActive(false);
      setDoubleActive({ razmik: false, gayane: false });
      setRoundResetNonce((n) => n + 1);
      voice.clearTranscript();
    },
    [voice]
  );

  // Scoring callbacks for active games
  const handleAwardPoints = useCallback(
    (points: number, reasonEs?: string, reasonHy?: string, countsAsCorrect = true) => {
      if (answerPenaltyActive && countsAsCorrect) {
        showToast(
          'Respuesta ya revelada · 0 puntos en esta pregunta',
          'Պատասխանն արդեն բացված է · 0 միավոր այս հարցի համար',
          'warn'
        );
        return;
      }

      const isFinalBattle = currentGameId === 30;
      const mult = (doubleActive[activePlayer] ? 2 : 1) * (isFinalBattle ? 2 : 1);
      const earned = points * mult;

      soundEngine.playCorrect();
      setPlayers((prev) => {
        const cur = prev[activePlayer];
        return {
          ...prev,
          [activePlayer]: {
            ...cur,
            points: Math.max(0, cur.points + earned),
            correctCount: cur.correctCount + (countsAsCorrect ? 1 : 0),
            gamePoints: {
              ...cur.gamePoints,
              [currentGameId]: (cur.gamePoints[currentGameId] || 0) + earned,
            },
          },
        };
      });
      setRoundPoints((prev) => ({
        ...prev,
        [activePlayer]: Math.max(0, prev[activePlayer] + earned),
      }));

      if (doubleActive[activePlayer]) {
        setDoubleActive((prev) => ({ ...prev, [activePlayer]: false }));
      }

      const name = activePlayer === 'razmik' ? 'Razmik' : 'Gayane';
      showToast(
        `+${earned} pts para ${name}${reasonEs ? ` · ${reasonEs}` : ''}`,
        `+${earned} միավոր (${name})${reasonHy ? ` · ${reasonHy}` : ''}`,
        'ok'
      );
    },
    [activePlayer, answerPenaltyActive, currentGameId, doubleActive, showToast]
  );

  const consumeShield = useCallback(() => {
    if (!shieldActive[activePlayer]) return false;
    setShieldActive((prev) => ({ ...prev, [activePlayer]: false }));
    soundEngine.playBonus();
    showToast('🛡️ ¡Escudo usado! Error bloqueado.', '🛡️ Վահանը պաշտպանեց սխալից։', 'info');
    return true;
  }, [activePlayer, shieldActive, showToast]);

  const handleWrongAttempt = useCallback(
    (deductSec = 0) => {
      if (consumeShield()) return;
      soundEngine.playWrong();
      if (deductSec > 0) {
        setTimers((prev) => ({
          ...prev,
          [activePlayer]: {
            ...prev[activePlayer],
            remainingMs: Math.max(0, prev[activePlayer].remainingMs - deductSec * 1000),
          },
        }));
      }
    },
    [activePlayer, consumeShield]
  );

  const handleMarkTurnDone = useCallback(() => {
    setTimers((prev) => {
      const cur = prev[activePlayer];
      const elapsed = Math.max(100, cur.durationSec * 1000 - cur.remainingMs);
      setPlayers((pPrev) => ({
        ...pPrev,
        [activePlayer]: {
          ...pPrev[activePlayer],
          responseTimesMs: [...pPrev[activePlayer].responseTimesMs, elapsed],
        },
      }));
      return {
        ...prev,
        [activePlayer]: {
          ...cur,
          running: false,
          finished: true,
          completedElapsedMs: elapsed,
        },
      };
    });
  }, [activePlayer]);

  const handleSwitchPlayer = useCallback(
    (next?: PlayerId) => {
      soundEngine.playClick();
      const target: PlayerId = next || (activePlayer === 'razmik' ? 'gayane' : 'razmik');
      setTimers((prev) => ({
        razmik: { ...prev.razmik, running: false },
        gayane: { ...prev.gayane, running: false },
      }));
      setActivePlayer(target);
      setShowAnswer(false);
      setAnswerPenaltyActive(false);
    },
    [activePlayer]
  );

  const handleToggleAnswer = useCallback(() => {
    setShowAnswer((prev) => {
      const next = !prev;
      if (next) {
        setAnswerPenaltyActive(true);
        showToast(
          'Respuesta visible · 0 puntos para este turno',
          'Պատասխանը բացված է · 0 միավոր այս քայլի համար',
          'warn'
        );
      }
      return next;
    });
  }, [showToast]);

  const handleUseBonus = useCallback(
    (pid: PlayerId, key: BonusKey) => {
      if ((players[pid].bonuses[key] || 0) <= 0) return;
      soundEngine.playBonus();

      setPlayers((prev) => ({
        ...prev,
        [pid]: {
          ...prev[pid],
          bonuses: {
            ...prev[pid].bonuses,
            [key]: Math.max(0, (prev[pid].bonuses[key] || 0) - 1),
          },
        },
      }));

      const applyEffect = (effect: BonusKey) => {
        if (effect === 'escudo') {
          setShieldActive((p) => ({ ...p, [pid]: true }));
          showToast('🛡️ Escudo activado: te protege de un error.', '🛡️ Վահանն ակտիվացված է։', 'ok');
        } else if (effect === 'tiempo') {
          setTimers((p) => ({
            ...p,
            [pid]: {
              ...p[pid],
              durationSec: p[pid].durationSec + 10,
              remainingMs: p[pid].remainingMs + 10000,
              expired: false,
            },
          }));
          showToast('⏳ ¡+10 segundos extra añadidos!', '⏳ Ավելացվեց +10 վայրկյան։', 'ok');
        } else if (effect === 'cambiar') {
          setSwapSignal((s) => s + 1);
          setShowAnswer(false);
          setAnswerPenaltyActive(false);
          showToast('🔄 ¡Reto cambiado por uno nuevo!', '🔄 Առաջադրանքը փոխարինվեց նորով։', 'info');
        } else if (effect === 'doble') {
          setDoubleActive((p) => ({ ...p, [pid]: true }));
          showToast('💎 ¡Doble punto activado en el próximo acierto!', '💎 Կրկնակի միավորը ակտիվացված է։', 'ok');
        } else if (effect === 'pista') {
          setHintSignal((h) => h + 1);
          showToast('💡 ¡Pista secreta desbloqueada!', '💡 Գաղտնի հուշումը բացվեց։', 'info');
        } else if (effect === 'congelar') {
          setTimers((p) => ({
            ...p,
            [pid]: { ...p[pid], frozenUntil: Date.now() + 5000 },
          }));
          showToast('❄️ ¡Reloj congelado durante 5 segundos!', '❄️ Ժամաչափը սառեցվեց 5 վայրկյանով։', 'info');
        } else if (effect === 'sorpresa') {
          const pool: BonusKey[] = ['tiempo', 'doble', 'escudo', 'congelar'];
          const picked = pool[Math.floor(Math.random() * pool.length)];
          showToast('🎁 ¡Caja sorpresa abierta!', '🎁 Անակնկալ տուփը բացվեց։', 'ok');
          applyEffect(picked);
        }
      };

      applyEffect(key);
    },
    [players, showToast]
  );

  // Finish current round: compare roundPoints, break ties by faster completion time, award +2 bonus to round winner
  const handleFinishRound = () => {
    const rPts = roundPoints.razmik;
    const gPts = roundPoints.gayane;
    const rTime = timers.razmik.completedElapsedMs;
    const gTime = timers.gayane.completedElapsedMs;

    let winner: PlayerId | 'empate' = 'empate';
    if (rPts > gPts) winner = 'razmik';
    else if (gPts > rPts) winner = 'gayane';
    else if (rTime !== null && gTime !== null && rTime !== gTime) {
      winner = rTime < gTime ? 'razmik' : 'gayane';
    }

    const record: RoundRecord = {
      id: `r-${Date.now()}`,
      roundNumber: history.length + 1,
      gameId: currentGameId,
      gameTitleEs: currentMeta.titleEs,
      gameTitleHy: currentMeta.titleHy,
      razmikPoints: rPts,
      gayanePoints: gPts,
      razmikTimeMs: rTime,
      gayaneTimeMs: gTime,
      winner,
      timestamp: Date.now(),
    };

    setHistory((prev) => [...prev, record]);
    if (winner !== 'empate') {
      setPlayers((prev) => ({
        ...prev,
        [winner]: {
          ...prev[winner],
          points: prev[winner].points + 2,
          roundWins: prev[winner].roundWins + 1,
        },
      }));
      soundEngine.playApplause();
      triggerConfetti();
      showToast(
        `🏆 ¡Ronda para ${winner === 'razmik' ? 'Razmik' : 'Gayane'}! (+2 pts extra)`,
        `🏆 Փուլը հաղթեց ${winner === 'razmik' ? 'Ռազմիկը' : 'Գայանեն'} (+2 լրացուցիչ միավոր)`,
        'ok'
      );
    } else {
      soundEngine.playBonus();
      showToast('🤝 ¡Empate en esta ronda! Gran trabajo de ambos.', '🤝 Այս փուլում ոչ-ոքի է։ Հրաշալի աշխատանք։', 'info');
    }

    // Advance queue depending on mode
    if (mode === 'sorpresa') {
      const played = new Set([...history.map((h) => h.gameId), currentGameId]);
      const unseen = GAMES_CATALOG.map((g) => g.id).filter((id) => !played.has(id));
      const pool = unseen.length > 0 ? unseen : GAMES_CATALOG.map((g) => g.id);
      const nextId = pool[Math.floor(Math.random() * pool.length)];
      switchGame(nextId);
    } else if (mode === 'libre') {
      setRoundPoints({ razmik: 0, gayane: 0 });
      setTimers({
        razmik: createTimer(currentMeta.defaultSeconds),
        gayane: createTimer(currentMeta.defaultSeconds),
      });
    } else if (queueIndex + 1 < queue.length) {
      const nextIdx = queueIndex + 1;
      setQueueIndex(nextIdx);
      switchGame(queue[nextIdx]);
    } else {
      soundEngine.playFinalFanfare();
      triggerConfetti();
      setFinalOpen(true);
    }
  };

  const handleSelectMode = (newMode: CompetitionMode) => {
    soundEngine.playClick();
    setMode(newMode);
    const q = buildQueueForMode(newMode, currentGameId);
    setQueue(q);
    setQueueIndex(0);
    if (newMode !== 'libre' && newMode !== 'duelo') {
      switchGame(q[0]);
    }
  };

  const handleStartTieBreaker = () => {
    setFinalOpen(false);
    const fastGames = [25, 13, 23, 11, 4];
    const pick = fastGames[Math.floor(Math.random() * fastGames.length)];
    setMode('duelo');
    setQueue([pick]);
    setQueueIndex(0);
    switchGame(pick);
    showToast('🔥 ¡DESEMPATE! El ganador de esta ronda se lleva la copa.', '🔥 ԼՐԱՑՈՒՑԻՉ ՓՈՒԼ։ Այս փուլի հաղթողը կստանա գավաթը։', 'warn');
  };

  const handleResetTournament = () => {
    setResetConfirmOpen(false);
    setFinalOpen(false);
    const q = buildQueueForMode(mode);
    setQueue(q);
    setQueueIndex(0);
    setPlayers({ razmik: createInitialStats(), gayane: createInitialStats() });
    setHistory([]);
    setUsedPool({});
    setShieldActive({ razmik: false, gayane: false });
    setDoubleActive({ razmik: false, gayane: false });
    switchGame(q[0]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('¡Nuevo torneo listo para empezar!', 'Նոր մրցաշարը պատրաստ է սկսելուն։', 'info');
  };

  const markUsedItem = useCallback((gameId: number, itemId: string) => {
    setUsedPool((prev) => {
      const list = prev[gameId] || [];
      if (list.includes(itemId)) return prev;
      return { ...prev, [gameId]: [...list, itemId] };
    });
  }, []);

  const manualAdjustPoint = (delta: number) => {
    soundEngine.playClick();
    setPlayers((prev) => ({
      ...prev,
      [activePlayer]: {
        ...prev[activePlayer],
        points: Math.max(0, prev[activePlayer].points + delta),
      },
    }));
    setRoundPoints((prev) => ({
      ...prev,
      [activePlayer]: Math.max(0, prev[activePlayer] + delta),
    }));
  };

  const activeTimer = timers[activePlayer];
  const playedGameIds = useMemo(() => history.map((h) => h.gameId), [history]);
  const totalPlanned = mode === 'libre' || mode === 'sorpresa' ? 30 : queue.length;
  const progressPct = Math.min(100, Math.round(((history.length + 1) / Math.max(1, totalPlanned)) * 100));

  return (
    <div className="min-h-screen flex flex-col text-[#0F2544]">
      {/* =====================================================================
          TOP GAME-SHOW HEADER BAR
          ===================================================================== */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-sky-200 shadow-xs">
        <div className="max-w-[1540px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 via-amber-400 to-pink-500 text-white flex items-center justify-center text-xl shadow-sm shrink-0">
              🏆
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black tracking-tight text-[#0F2544] leading-none">
                <EsText es="¡DUELO DE CAMPEONES!" hy="ՉԵՄՊԻՈՆՆԵՐԻ ՄԵՆԱՄԱՐՏ" inline />
              </h1>
              <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mt-0.5">
                <span className="text-orange-600">⚽ Razmik</span>
                <span>vs</span>
                <span className="text-pink-600">🌸 Gayane</span>
                <span className="text-slate-300">·</span>
                <span className="text-sky-700">
                  <EsText es={`Ronda ${history.length + 1}`} hy={`Փուլ ${history.length + 1}`} inline />
                </span>
              </div>
            </div>
          </div>

          {/* Mode Selector + 30 Games Picker */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Modo de competición"
              value={mode}
              onChange={(e) => handleSelectMode(e.target.value as CompetitionMode)}
              className="px-3 py-2 rounded-xl border border-sky-200 bg-sky-50/70 text-xs sm:text-sm font-bold text-[#0F2544] focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
              {MODE_DEFS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.emoji} {m.labelEs}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPickerOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl bg-[#0F2544] hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-xs"
            >
              <Gamepad2 className="w-4 h-4 text-sky-300" />
              <EsBtnLabel es="30 Juegos" hy="30 Խաղ" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setFinalOpen(true);
              }}
              className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-bold text-xs sm:text-sm flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4 text-amber-600" />
              <EsBtnLabel es="Resultados" hy="Արդյունքներ" />
            </button>
          </div>

          {/* Audio + Fullscreen Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const on = soundEngine.toggleMusic();
                setMusicOn(on);
              }}
              title="Música de fondo"
              className={`p-2 rounded-xl border transition-colors ${
                musicOn ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-slate-600 border-sky-200 hover:bg-sky-50'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                const next = !muted;
                setMuted(next);
                soundEngine.setMuted(next);
                if (next) setMusicOn(false);
              }}
              title="Silenciar / Sonido"
              className="p-2 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 text-slate-700"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-sky-600" />}
            </button>

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                setMuted(v === 0);
                soundEngine.setMuted(v === 0);
                soundEngine.setVolume(v);
              }}
              aria-label="Volumen"
              className="w-16 accent-sky-600 hidden sm:block"
            />

            <button
              type="button"
              onClick={toggleFullscreen}
              title="Pantalla completa"
              className="p-2 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 text-slate-700"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Thin Competition Progress Bar */}
        <div className="h-1 bg-sky-100 w-full">
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-sky-500 to-pink-500 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* =====================================================================
          MAIN 3-COLUMN ARENA (RAZMIK · GAME STAGE · GAYANE)
          ===================================================================== */}
      <main className="flex-1 max-w-[1540px] w-full mx-auto px-3 sm:px-5 py-4 grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* LEFT COLUMN: RAZMIK */}
        <div className="xl:col-span-3 order-2 xl:order-1">
          <PlayerPanel
            playerId="razmik"
            stats={players.razmik}
            timer={timers.razmik}
            roundPoints={roundPoints.razmik}
            isActive={activePlayer === 'razmik'}
            shieldActive={shieldActive.razmik}
            doubleActive={doubleActive.razmik}
            onSelectPlayer={() => handleSwitchPlayer('razmik')}
            onStart={() => startTimerForPlayer('razmik')}
            onPause={() => pauseTimerForPlayer('razmik')}
            onResume={() => resumeTimerForPlayer('razmik')}
            onStop={() => stopTimerForPlayer('razmik')}
            onReset={() => resetTimerForPlayer('razmik')}
            onChangeDuration={(sec) => changeDurationForPlayer('razmik', sec)}
            onUseBonus={(k) => handleUseBonus('razmik', k)}
          />
        </div>

        {/* CENTER COLUMN: GAME STAGE + TEACHER CONTROL PANEL */}
        <section className="xl:col-span-6 order-1 xl:order-2 space-y-4">
          {/* Active Game Card */}
          <div className="bg-white border border-sky-200 rounded-2xl shadow-sm overflow-hidden">
            {/* Game Header + Essential Armenian / Answer / Teacher / Voice Controls */}
            <div className="px-4 sm:px-5 py-4 bg-gradient-to-r from-sky-50 via-white to-sky-50 border-b border-sky-100 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-2xl shrink-0">
                    {currentMeta.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                      <EsText es={`Juego #${currentMeta.id} de 30`} hy={`Խաղ #${currentMeta.id}՝ 30-ից`} inline />
                      {currentMeta.id === 30 && (
                        <span className="ml-2 text-amber-700">· 👑 ×2</span>
                      )}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-[#0F2544] leading-tight">
                      <EsText es={currentMeta.titleEs} hy={currentMeta.titleHy} speakable />
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                      <EsText es={currentMeta.descEs} hy={currentMeta.descHy} speakable />
                    </p>
                  </div>
                </div>
              </div>

              {/* Mandatory Game Utility Bar: 🇦🇲 Հայերեն, 👁️ Ver respuesta, 👨‍🏫 Modo profesor, 🎙️ Voz */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    toggleAllHy();
                  }}
                  className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center gap-1.5 ${
                    showAllHy
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                      : 'bg-white text-[#0F2544] border-sky-200 hover:bg-sky-50'
                  }`}
                >
                  <span>🇦🇲</span>
                  <span>Հայերեն</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    handleToggleAnswer();
                  }}
                  className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center gap-1.5 ${
                    showAnswer
                      ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                      : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                  }`}
                >
                  {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  <EsBtnLabel
                    es={showAnswer ? 'Ocultar respuesta' : 'Ver respuesta'}
                    hy={showAnswer ? 'Թաքցնել պատասխանը' : 'Դիտել պատասխանը'}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setTeacherModalOpen(true);
                  }}
                  className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold text-xs sm:text-sm flex items-center gap-1.5"
                >
                  <GraduationCap className="w-4 h-4" />
                  <EsBtnLabel es="Modo profesor" hy="Ուսուցչի ռեժիմ" />
                </button>

                {voice.supported && (
                  <button
                    type="button"
                    onClick={voice.toggleListening}
                    className={`px-3 py-2 rounded-xl font-bold text-xs sm:text-sm border flex items-center gap-1.5 transition-all ${
                      voice.listening
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-white text-[#0F2544] border-sky-200 hover:bg-sky-50'
                    }`}
                  >
                    {voice.listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-sky-600" />}
                    <EsBtnLabel es={voice.listening ? 'Escuchando...' : 'Voz ES'} hy={voice.listening ? 'Լսում է...' : 'Ձայն ES'} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => speakSpanish(`${currentMeta.titleEs}. ${currentMeta.descEs}`)}
                  className="ml-auto px-2.5 py-2 rounded-xl bg-white border border-sky-200 hover:bg-sky-50 text-sky-700 text-xs font-bold flex items-center gap-1"
                  title="Escuchar instrucciones en español"
                >
                  <Volume2 className="w-4 h-4" />
                  <EsBtnLabel es="Escuchar" hy="Լսել" />
                </button>
              </div>
            </div>

            {/* Active Turn & Live Toast Strip */}
            <div
              className={`px-4 sm:px-5 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${
                activePlayer === 'razmik'
                  ? 'bg-orange-50/80 border-orange-200 text-orange-900'
                  : 'bg-pink-50/80 border-pink-200 text-pink-900'
              }`}
            >
              <div className="flex items-center gap-2">
                <span>{activePlayer === 'razmik' ? '⚽' : '🌸'}</span>
                <EsText
                  es={`Turno activo: ${activePlayer === 'razmik' ? 'Razmik (Equipo Naranja)' : 'Gayane (Equipo Rosa)'}`}
                  hy={`Ակտիվ հերթ՝ ${activePlayer === 'razmik' ? 'Ռազմիկ (Նարնջագույն թիմ)' : 'Գայանե (Վարդագույն թիմ)'}`}
                  inline
                />
              </div>

              {toast ? (
                <div
                  className={`px-2.5 py-1 rounded-lg animate-pop-in ${
                    toast.tone === 'ok'
                      ? 'bg-emerald-600 text-white'
                      : toast.tone === 'warn'
                      ? 'bg-amber-500 text-white'
                      : 'bg-[#0F2544] text-white'
                  }`}
                >
                  <EsText es={toast.es} hy={toast.hy} inline hyClassName="!text-sky-100 !bg-transparent !border-0" />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSwitchPlayer()}
                  className="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-black/10 text-[#0F2544] flex items-center gap-1"
                >
                  <Users className="w-3.5 h-3.5" />
                  <EsBtnLabel es="Cambiar turno" hy="Փոխել հերթը" />
                </button>
              )}
            </div>

            {/* INTERACTIVE GAME STAGE */}
            <div className="p-4 sm:p-5">
              <ActiveGameRenderer
                key={`${currentGameId}-${roundResetNonce}`}
                gameId={currentGameId}
                activePlayer={activePlayer}
                timerRunning={activeTimer.running}
                remainingMs={activeTimer.remainingMs}
                totalDurationMs={activeTimer.durationSec * 1000}
                timeExpired={activeTimer.expired}
                showAnswer={showAnswer}
                setShowAnswer={setShowAnswer}
                answerPenaltyActive={answerPenaltyActive}
                onAwardPoints={handleAwardPoints}
                onWrongAttempt={handleWrongAttempt}
                onMarkTurnDone={handleMarkTurnDone}
                onStartTimer={(skip) => startTimerForPlayer(activePlayer, skip)}
                onPauseTimer={() => pauseTimerForPlayer(activePlayer)}
                onResetTimer={(sec) => resetTimerForPlayer(activePlayer, sec)}
                onSetTeacherAnswer={setTeacherAnswer}
                onSwitchPlayer={handleSwitchPlayer}
                nextSignal={nextSignal}
                hintSignal={hintSignal}
                swapSignal={swapSignal}
                acceptSignal={acceptSignal}
                shieldActive={shieldActive[activePlayer]}
                consumeShield={consumeShield}
                doubleActive={doubleActive[activePlayer]}
                voiceTranscript={voice.transcript}
                clearVoiceTranscript={voice.clearTranscript}
                usedPool={usedPool}
                markUsedItem={markUsedItem}
              />
            </div>

            {/* Round Summary & Finish Round CTA */}
            <div className="px-4 sm:px-5 py-3 bg-sky-50/70 border-t border-sky-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs font-extrabold">
                <span className="text-orange-700">⚽ Razmik: {roundPoints.razmik} pts</span>
                <span className="text-slate-300">|</span>
                <span className="text-pink-700">🌸 Gayane: {roundPoints.gayane} pts</span>
              </div>
              <button
                type="button"
                onClick={handleFinishRound}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:opacity-95 text-white font-extrabold text-xs sm:text-sm shadow-sm flex items-center gap-1.5"
              >
                <Trophy className="w-4 h-4" />
                <EsBtnLabel es="Finalizar ronda y siguiente juego" hy="Ավարտել փուլը և անցնել հաջորդին" />
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* =================================================================
              TEACHER CONTROL PANEL (ALL 18 REQUESTED CONTROLS)
              ================================================================= */}
          <div className="bg-white border border-sky-200 rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-800 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <EsText es="Panel de control del profesor" hy="Ուսուցչի կառավարման վահանակ" inline />
              </div>
              <div className="text-[11px] font-semibold text-slate-500">
                <EsText
                  es="Haz clic en cualquier texto en español para ver su traducción al armenio."
                  hy="Սեղմիր ցանկացած իսպաներեն տեքստի վրա՝ հայերեն թարգմանությունը տեսնելու համար։"
                  inline
                />
              </div>
            </div>

            {/* Row 1: Timer & Turn Controls */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => startTimerForPlayer(activePlayer)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5" />
                <EsBtnLabel es="Empezar" hy="Սկսել" />
              </button>
              <button
                type="button"
                onClick={() => pauseTimerForPlayer(activePlayer)}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1"
              >
                <Pause className="w-3.5 h-3.5" />
                <EsBtnLabel es="Pausar" hy="Դադար" />
              </button>
              <button
                type="button"
                onClick={() => resumeTimerForPlayer(activePlayer)}
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5" />
                <EsBtnLabel es="Continuar" hy="Շարունակել" />
              </button>
              <button
                type="button"
                onClick={() => stopTimerForPlayer(activePlayer)}
                className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1"
              >
                <Square className="w-3.5 h-3.5" />
                <EsBtnLabel es="Detener" hy="Կանգնեցնել" />
              </button>
              <button
                type="button"
                onClick={() => handleSwitchPlayer()}
                className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1"
              >
                <Users className="w-3.5 h-3.5" />
                <EsBtnLabel es="Cambiar jugador" hy="Փոխել խաղացողին" />
              </button>
            </div>

            {/* Row 2: Evaluation, Hints, Questions */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleAwardPoints(1, 'Respuesta correcta', 'Ճիշտ պատասխան', true)}
                className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-xs flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <EsBtnLabel es="Respuesta correcta" hy="Ճիշտ պատասխան" />
              </button>
              <button
                type="button"
                onClick={() => handleWrongAttempt(0)}
                className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-bold text-xs flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                <EsBtnLabel es="Respuesta incorrecta" hy="Սխալ պատասխան" />
              </button>
              <button
                type="button"
                onClick={() => setAcceptSignal((s) => s + 1)}
                className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-300 font-bold text-xs"
              >
                <EsBtnLabel es="Aceptar respuesta" hy="Ընդունել պատասխանը" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setHintSignal((h) => h + 1);
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <EsBtnLabel es="Ver pista" hy="Դիտել հուշումը" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setNextSignal((n) => n + 1);
                  setShowAnswer(false);
                  setAnswerPenaltyActive(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 font-bold text-xs"
              >
                <EsBtnLabel es="Siguiente pregunta / reto" hy="Հաջորդ հարցը / փորձությունը" />
              </button>
            </div>

            {/* Row 3: Manual Points, Time Change, Resets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-sky-100">
              <button
                type="button"
                onClick={() => manualAdjustPoint(1)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-sky-200 hover:bg-sky-50 font-bold text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5 text-emerald-600" />
                <EsBtnLabel es="Añadir punto" hy="Ավելացնել միավոր" />
              </button>
              <button
                type="button"
                onClick={() => manualAdjustPoint(-1)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-sky-200 hover:bg-sky-50 font-bold text-xs flex items-center gap-1"
              >
                <Minus className="w-3.5 h-3.5 text-rose-600" />
                <EsBtnLabel es="Quitar punto" hy="Հանել միավոր" />
              </button>

              <div className="flex items-center gap-1 bg-sky-50/70 border border-sky-200 rounded-lg px-2 py-1">
                <Clock className="w-3.5 h-3.5 text-sky-700" />
                <span className="text-[11px] font-bold text-sky-900 mr-1">
                  <EsText es="Cambiar tiempo:" hy="Փոխել ժամանակը՝" inline />
                </span>
                {TIME_PRESETS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      changeDurationForPlayer('razmik', s);
                      changeDurationForPlayer('gayane', s);
                    }}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-extrabold ${
                      activeTimer.durationSec === s
                        ? 'bg-[#0F2544] text-white'
                        : 'bg-white text-slate-600 hover:bg-sky-100'
                    }`}
                  >
                    {s}s
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => switchGame(currentGameId, true)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-sky-200 hover:bg-sky-50 font-bold text-xs flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <EsBtnLabel es="Reiniciar ronda" hy="Վերսկսել փուլը" />
              </button>
              <button
                type="button"
                onClick={() => setResetConfirmOpen(true)}
                className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs flex items-center gap-1"
              >
                <Flame className="w-3.5 h-3.5" />
                <EsBtnLabel es="Reiniciar torneo" hy="Վերսկսել մրցաշարը" />
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: GAYANE */}
        <div className="xl:col-span-3 order-3">
          <PlayerPanel
            playerId="gayane"
            stats={players.gayane}
            timer={timers.gayane}
            roundPoints={roundPoints.gayane}
            isActive={activePlayer === 'gayane'}
            shieldActive={shieldActive.gayane}
            doubleActive={doubleActive.gayane}
            onSelectPlayer={() => handleSwitchPlayer('gayane')}
            onStart={() => startTimerForPlayer('gayane')}
            onPause={() => pauseTimerForPlayer('gayane')}
            onResume={() => resumeTimerForPlayer('gayane')}
            onStop={() => stopTimerForPlayer('gayane')}
            onReset={() => resetTimerForPlayer('gayane')}
            onChangeDuration={(sec) => changeDurationForPlayer('gayane', sec)}
            onUseBonus={(k) => handleUseBonus('gayane', k)}
          />
        </div>
      </main>

      {/* Modals & Celebration Overlays */}
      <GamePickerModal
        open={pickerOpen}
        currentGameId={currentGameId}
        playedGameIds={playedGameIds}
        onSelectGame={(id) => switchGame(id, false)}
        onClose={() => setPickerOpen(false)}
      />

      <TeacherPrivateModal
        open={teacherModalOpen}
        payload={teacherAnswer}
        onClose={() => setTeacherModalOpen(false)}
      />

      <ResetConfirmModal
        open={resetConfirmOpen}
        onConfirm={handleResetTournament}
        onCancel={() => setResetConfirmOpen(false)}
      />

      <FinalResultsModal
        open={finalOpen}
        razmik={players.razmik}
        gayane={players.gayane}
        history={history}
        onClose={() => setFinalOpen(false)}
        onStartTieBreaker={handleStartTieBreaker}
        onNewTournament={handleResetTournament}
      />

      <CountdownOverlay value={countdown} />
      <ConfettiOverlay active={confetti} />
    </div>
  );
}

export default function App() {
  return (
    <ArmenianProvider>
      <DueloAppInner />
    </ArmenianProvider>
  );
}
