import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, RotateCcw, Search, ShieldAlert, Trophy, X } from 'lucide-react';
import {
  AwardCategory,
  GAME_BY_ID,
  GAMES_CATALOG,
  PlayerId,
  PlayerStats,
  RoundRecord,
  TeacherAnswerPayload,
} from './types';
import { EsBtnLabel, EsText } from './i18n';
import { GayaneAvatar, RazmikAvatar } from './scenes';
import { soundEngine } from './audio';

/* ============================================================================
   1. SEARCHABLE 30-GAME PICKER MODAL
   ============================================================================ */
export function GamePickerModal({
  open,
  currentGameId,
  playedGameIds,
  onSelectGame,
  onClose,
}: {
  open: boolean;
  currentGameId: number;
  playedGameIds: number[];
  onSelectGame: (id: number) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GAMES_CATALOG;
    return GAMES_CATALOG.filter(
      (g) =>
        String(g.id).includes(q) ||
        g.titleEs.toLowerCase().includes(q) ||
        g.titleHy.toLowerCase().includes(q) ||
        g.descEs.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0F2544]/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white border border-sky-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[86vh] flex flex-col overflow-hidden animate-pop-in">
        {/* Header */}
        <div className="px-5 py-4 border-b border-sky-100 flex items-center justify-between gap-3 bg-sky-50/70">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0F2544]">
              🎮 <EsText es="Elegir entre los 30 juegos" hy="Ընտրել 30 խաղերից" inline />
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              <EsText
                es="Cambiar de juego mantiene todos los puntos, victorias y el progreso del torneo."
                hy="Խաղը փոխելիս բոլոր միավորները, հաղթանակները և մրցաշարի առաջընթացը պահպանվում են։"
              />
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 rounded-xl bg-white border border-sky-200 hover:bg-sky-100 flex items-center justify-center text-[#0F2544]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input */}
        <div className="px-5 py-3 border-b border-sky-100 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar juego por nombre o número (1-30)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50/40 text-sm font-semibold text-[#0F2544] focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>

        {/* Scrollable Grid */}
        <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filtered.map((g) => {
            const active = g.id === currentGameId;
            const played = playedGameIds.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onSelectGame(g.id);
                  onClose();
                }}
                className={`p-3 rounded-xl border-2 text-left transition-all flex items-start gap-3 ${
                  active
                    ? 'border-sky-500 bg-sky-50 shadow-sm'
                    : 'border-sky-100 bg-white hover:border-sky-300 hover:bg-sky-50/40'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-sky-100/70 flex items-center justify-center text-2xl shrink-0">
                  {g.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-extrabold text-sky-700">#{g.id}</span>
                    <span className="text-[11px] font-bold text-slate-400 font-mono">{g.defaultSeconds}s</span>
                  </div>
                  <div className="text-sm font-extrabold text-[#0F2544] leading-tight mt-0.5">
                    <EsText es={g.titleEs} hy={g.titleHy} inline />
                  </div>
                  {played && (
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="w-3 h-3" />
                      <EsText es="Jugado" hy="Խաղացված" inline />
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. PRIVATE TEACHER PREVIEW MODAL (MODO PROFESOR)
   ============================================================================ */
export function TeacherPrivateModal({
  open,
  payload,
  onClose,
}: {
  open: boolean;
  payload: TeacherAnswerPayload | null;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0F2544]/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border-2 border-indigo-200 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-pop-in">
        <div className="px-5 py-4 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              👨‍🏫 <EsText es="Vista privada · Modo profesor" hy="Անձնական դիտում · Ուսուցչի ռեժիմ" inline />
            </div>
            <h3 className="text-base font-extrabold text-[#0F2544] mt-0.5">
              {payload ? <EsText es={payload.titleEs} hy={payload.titleHy} inline /> : <EsText es="Guía de respuesta" hy="Պատասխանի ուղեցույց" inline />}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white border border-indigo-200 flex items-center justify-center text-indigo-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-2.5 max-h-[60vh] overflow-y-auto">
          <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            <EsText
              es="Ver esta ventana no quita puntos al jugador actual."
              hy="Այս պատուհանը դիտելը միավորներ չի հանում ընթացիկ խաղացողից։"
            />
          </div>
          {payload && payload.lines.length > 0 ? (
            payload.lines.map((line, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-[#0F2544]">
                <EsText es={line.es} hy={line.hy} speakable />
              </div>
            ))
          ) : (
            <div className="text-sm text-slate-500">
              <EsText es="No hay respuesta fija para esta actividad abierta." hy="Այս բաց առաջադրանքի համար մեկ հաստատուն պատասխան չկա։" />
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-slate-100 flex justify-end bg-slate-50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm"
          >
            <EsBtnLabel es="Cerrar vista privada" hy="Փակել անձնական դիտումը" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. RESET TOURNAMENT CONFIRMATION MODAL
   ============================================================================ */
export function ResetConfirmModal({
  open,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0F2544]/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-sky-200 rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4 animate-pop-in">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-[#0F2544]">
              <EsText es="¿Reiniciar todo el torneo?" hy="Վերսկսե՞լ ամբողջ մրցաշարը։" inline />
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              <EsText
                es="Se pondrán a cero los puntos, las victorias y el historial de rondas."
                hy="Միավորները, հաղթանակները և փուլերի պատմությունը կզրոյացվեն։"
              />
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F2544] font-bold text-sm"
          >
            <EsBtnLabel es="Cancelar" hy="Չեղարկել" />
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <EsBtnLabel es="Sí, reiniciar torneo" hy="Այո, վերսկսել" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. FINAL RESULTS & POSITIVE AWARDS MODAL
   ============================================================================ */
function formatSec(ms: number | null): string {
  if (ms === null || !Number.isFinite(ms)) return '—';
  return `${(ms / 1000).toFixed(2)}s`;
}

function getBestGame(gamePoints: Record<number, number>): { es: string; hy: string } {
  let bestId = 0;
  let bestPts = -1;
  Object.entries(gamePoints).forEach(([k, v]) => {
    if (v > bestPts) {
      bestPts = v;
      bestId = Number(k);
    }
  });
  const meta = GAME_BY_ID[bestId];
  if (!meta || bestPts <= 0) return { es: 'Todos por igual', hy: 'Բոլորը հավասարապես' };
  return { es: `${meta.emoji} ${meta.titleEs} (${bestPts} pts)`, hy: `${meta.emoji} ${meta.titleHy} (${bestPts} միավոր)` };
}

function getCategoryScore(stats: PlayerStats, cat: AwardCategory): number {
  let total = 0;
  Object.entries(stats.gamePoints).forEach(([idStr, pts]) => {
    const meta = GAME_BY_ID[Number(idStr)];
    if (meta && meta.category === cat) total += pts;
  });
  return total;
}

export function FinalResultsModal({
  open,
  razmik,
  gayane,
  history,
  onClose,
  onStartTieBreaker,
  onNewTournament,
}: {
  open: boolean;
  razmik: PlayerStats;
  gayane: PlayerStats;
  history: RoundRecord[];
  onClose: () => void;
  onStartTieBreaker: () => void;
  onNewTournament: () => void;
}) {
  const summary = useMemo(() => {
    const rAvg =
      razmik.responseTimesMs.length > 0
        ? razmik.responseTimesMs.reduce((a, b) => a + b, 0) / razmik.responseTimesMs.length
        : null;
    const gAvg =
      gayane.responseTimesMs.length > 0
        ? gayane.responseTimesMs.reduce((a, b) => a + b, 0) / gayane.responseTimesMs.length
        : null;
    const rBest = razmik.responseTimesMs.length > 0 ? Math.min(...razmik.responseTimesMs) : null;
    const gBest = gayane.responseTimesMs.length > 0 ? Math.min(...gayane.responseTimesMs) : null;

    const winner: PlayerId | 'empate' =
      razmik.points > gayane.points
        ? 'razmik'
        : gayane.points > razmik.points
        ? 'gayane'
        : razmik.roundWins > gayane.roundWins
        ? 'razmik'
        : gayane.roundWins > razmik.roundWins
        ? 'gayane'
        : 'empate';

    // Pick winners for the 7 positive awards, keeping balance when tied
    const pickCat = (cat: AwardCategory, fallback: PlayerId): PlayerId => {
      const rs = getCategoryScore(razmik, cat);
      const gs = getCategoryScore(gayane, cat);
      if (rs > gs) return 'razmik';
      if (gs > rs) return 'gayane';
      return fallback;
    };

    const fastest: PlayerId =
      rBest !== null && gBest !== null ? (rBest <= gBest ? 'razmik' : 'gayane') : pickCat('speed', 'razmik');

    const awards: Array<{ emoji: string; titleEs: string; titleHy: string; player: PlayerId | 'ambos' }> = [
      {
        emoji: '⚡',
        titleEs: fastest === 'razmik' ? 'El más rápido' : 'La más rápida',
        titleHy: 'Ամենաարագը',
        player: fastest,
      },
      { emoji: '🧠', titleEs: 'Mejor memoria', titleHy: 'Լավագույն հիշողություն', player: pickCat('memory', 'gayane') },
      { emoji: '🕵️', titleEs: 'Mejor detective', titleHy: 'Լավագույն խուզարկու', player: pickCat('detective', 'razmik') },
      {
        emoji: '🎤',
        titleEs: pickCat('speaking', 'gayane') === 'razmik' ? 'Maestro de conversación' : 'Maestra de conversación',
        titleHy: 'Խոսակցության վարպետ',
        player: pickCat('speaking', 'gayane'),
      },
      { emoji: '👁️', titleEs: 'Ojo de águila', titleHy: 'Արծվի աչք', player: pickCat('attention', 'razmik') },
      {
        emoji: '🎨',
        titleEs: pickCat('creativity', 'gayane') === 'razmik' ? 'Más creativo' : 'Más creativa',
        titleHy: 'Ամենաստեղծագործը',
        player: pickCat('creativity', 'gayane'),
      },
      {
        emoji: '🏆',
        titleEs: winner === 'razmik' ? 'Campeón del día' : winner === 'gayane' ? 'Campeona del día' : 'Campeones del día',
        titleHy: 'Օրվա չեմպիոն',
        player: winner === 'empate' ? 'ambos' : winner,
      },
    ];

    return { rAvg, gAvg, rBest, gBest, winner, awards };
  }, [razmik, gayane]);

  if (!open) return null;

  const isTied = summary.winner === 'empate';

  return (
    <div className="fixed inset-0 z-50 bg-[#0F2544]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white border border-sky-200 rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-pop-in">
        {/* Celebration Banner */}
        <div className="px-6 py-5 bg-gradient-to-r from-orange-50 via-amber-50 to-pink-50 border-b border-amber-200 flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700">
              <Trophy className="w-4 h-4" />
              <EsText es="Resultados finales · ¡Duelo de Campeones!" hy="Վերջնական արդյունքներ · Չեմպիոնների մենամարտ" inline />
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0F2544]">
              {summary.winner === 'razmik' ? (
                <EsText
                  es="«¡Felicidades, Razmik! ¡Eres el campeón de hoy!»"
                  hy="«Շնորհավորում ենք, Ռազմիկ։ Դու այսօրվա չեմպիոնն ես»։"
                  speakable
                />
              ) : summary.winner === 'gayane' ? (
                <EsText
                  es="«¡Felicidades, Gayane! ¡Eres la campeona de hoy!»"
                  hy="«Շնորհավորում ենք, Գայանե։ Դու այսօրվա չեմպիոնն ես»։"
                  speakable
                />
              ) : (
                <EsText
                  es="«¡Empate épico entre Razmik y Gayane!»"
                  hy="«Հրաշալի ոչ-ոքի Ռազմիկի և Գայանեի միջև»։"
                  speakable
                />
              )}
            </h2>
            <p className="text-sm font-bold text-sky-800">
              🌟{' '}
              <EsText
                es="«¡Sois increíbles! ¡Cada día habláis mejor español!»"
                hy="«Դուք հրաշալի եք։ Ամեն օր ավելի լավ եք խոսում իսպաներեն»։"
                inline
              />
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-9 h-9 rounded-xl bg-white border border-amber-200 flex items-center justify-center text-[#0F2544] shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Scoreboard Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Razmik */}
            <div className="rounded-2xl border-2 border-orange-200 bg-orange-50/50 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <RazmikAvatar size={60} active={summary.winner === 'razmik'} />
                <div>
                  <div className="text-lg font-black text-orange-700">⚽ Razmik</div>
                  <div className="text-xs font-bold text-orange-600">
                    <EsText es="Equipo Naranja" hy="Նարնջագույն թիմ" inline />
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-3xl font-black font-mono text-[#0F2544]">{razmik.points}</div>
                  <div className="text-[11px] font-bold text-slate-500">
                    <EsText es="Puntos totales" hy="Ընդհանուր միավորներ" inline />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white rounded-xl p-2.5 border border-orange-100">
                  <div className="text-slate-500"><EsText es="Rondas ganadas" hy="Հաղթած փուլեր" inline /></div>
                  <div className="font-extrabold text-base text-[#0F2544]">{razmik.roundWins}</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-orange-100">
                  <div className="text-slate-500"><EsText es="Respuestas correctas" hy="Ճիշտ պատասխաններ" inline /></div>
                  <div className="font-extrabold text-base text-[#0F2544]">{razmik.correctCount}</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-orange-100">
                  <div className="text-slate-500"><EsText es="Tiempo medio" hy="Միջին ժամանակ" inline /></div>
                  <div className="font-extrabold text-sm font-mono text-[#0F2544]">{formatSec(summary.rAvg)}</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-orange-100">
                  <div className="text-slate-500"><EsText es="Mejor tiempo" hy="Լավագույն ժամանակ" inline /></div>
                  <div className="font-extrabold text-sm font-mono text-[#0F2544]">{formatSec(summary.rBest)}</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-orange-100 text-xs">
                <span className="text-slate-500 font-semibold"><EsText es="Juego estrella:" hy="Լավագույն խաղ՝" inline /> </span>
                <span className="font-bold text-[#0F2544]">
                  <EsText es={getBestGame(razmik.gamePoints).es} hy={getBestGame(razmik.gamePoints).hy} inline />
                </span>
              </div>
            </div>

            {/* Gayane */}
            <div className="rounded-2xl border-2 border-pink-200 bg-pink-50/50 p-4 space-y-3">
              <div className="flex items-center gap-3">
                <GayaneAvatar size={60} active={summary.winner === 'gayane'} />
                <div>
                  <div className="text-lg font-black text-pink-700">🌸 Gayane</div>
                  <div className="text-xs font-bold text-pink-600">
                    <EsText es="Equipo Rosa" hy="Վարդագույն թիմ" inline />
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-3xl font-black font-mono text-[#0F2544]">{gayane.points}</div>
                  <div className="text-[11px] font-bold text-slate-500">
                    <EsText es="Puntos totales" hy="Ընդհանուր միավորներ" inline />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white rounded-xl p-2.5 border border-pink-100">
                  <div className="text-slate-500"><EsText es="Rondas ganadas" hy="Հաղթած փուլեր" inline /></div>
                  <div className="font-extrabold text-base text-[#0F2544]">{gayane.roundWins}</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-pink-100">
                  <div className="text-slate-500"><EsText es="Respuestas correctas" hy="Ճիշտ պատասխաններ" inline /></div>
                  <div className="font-extrabold text-base text-[#0F2544]">{gayane.correctCount}</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-pink-100">
                  <div className="text-slate-500"><EsText es="Tiempo medio" hy="Միջին ժամանակ" inline /></div>
                  <div className="font-extrabold text-sm font-mono text-[#0F2544]">{formatSec(summary.gAvg)}</div>
                </div>
                <div className="bg-white rounded-xl p-2.5 border border-pink-100">
                  <div className="text-slate-500"><EsText es="Mejor tiempo" hy="Լավագույն ժամանակ" inline /></div>
                  <div className="font-extrabold text-sm font-mono text-[#0F2544]">{formatSec(summary.gBest)}</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-2.5 border border-pink-100 text-xs">
                <span className="text-slate-500 font-semibold"><EsText es="Juego estrella:" hy="Լավագույն խաղ՝" inline /> </span>
                <span className="font-bold text-[#0F2544]">
                  <EsText es={getBestGame(gayane.gamePoints).es} hy={getBestGame(gayane.gamePoints).hy} inline />
                </span>
              </div>
            </div>
          </div>

          {/* 7 Positive Awards */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F2544]">
              <Award className="w-4 h-4 text-amber-500" />
              <EsText es="Premios especiales de hoy" hy="Այսօրվա հատուկ մրցանակները" inline />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {summary.awards.map((a, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border ${
                    a.player === 'razmik'
                      ? 'bg-orange-50/70 border-orange-200'
                      : a.player === 'gayane'
                      ? 'bg-pink-50/70 border-pink-200'
                      : 'bg-amber-50 border-amber-300'
                  }`}
                >
                  <div className="text-xl">{a.emoji}</div>
                  <div className="text-xs font-extrabold text-[#0F2544] mt-1">
                    <EsText es={a.titleEs} hy={a.titleHy} inline />
                  </div>
                  <div className="text-xs font-bold mt-1 text-slate-600">
                    {a.player === 'razmik' ? '⚽ Razmik' : a.player === 'gayane' ? '🌸 Gayane' : '⚽ Razmik & 🌸 Gayane'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Round History */}
          {history.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm font-extrabold text-[#0F2544]">
                📋 <EsText es="Historial de rondas" hy="Փուլերի պատմություն" inline />
              </div>
              <div className="border border-sky-100 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-sky-50 text-[#0F2544] font-bold">
                    <tr>
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2"><EsText es="Juego" hy="Խաղ" inline /></th>
                      <th className="px-3 py-2 text-orange-700">⚽ Razmik</th>
                      <th className="px-3 py-2 text-pink-700">🌸 Gayane</th>
                      <th className="px-3 py-2"><EsText es="Ganador" hy="Հաղթող" inline /></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sky-100 bg-white">
                    {history.map((h) => (
                      <tr key={h.id}>
                        <td className="px-3 py-2 font-bold text-slate-500">{h.roundNumber}</td>
                        <td className="px-3 py-2 font-semibold text-[#0F2544]">
                          <EsText es={h.gameTitleEs} hy={h.gameTitleHy} inline />
                        </td>
                        <td className="px-3 py-2 font-mono font-bold text-orange-700">
                          {h.razmikPoints} pts {h.razmikTimeMs !== null ? `(${formatSec(h.razmikTimeMs)})` : ''}
                        </td>
                        <td className="px-3 py-2 font-mono font-bold text-pink-700">
                          {h.gayanePoints} pts {h.gayaneTimeMs !== null ? `(${formatSec(h.gayaneTimeMs)})` : ''}
                        </td>
                        <td className="px-3 py-2 font-bold">
                          {h.winner === 'razmik' ? '⚽ Razmik' : h.winner === 'gayane' ? '🌸 Gayane' : '🤝 Empate'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-sky-100 bg-sky-50/60 flex flex-wrap items-center justify-between gap-3">
          {isTied ? (
            <button
              type="button"
              onClick={onStartTieBreaker}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 hover:opacity-95 text-white font-extrabold text-sm shadow-md flex items-center gap-2"
            >
              <Flame className="w-4 h-4" />
              <EsBtnLabel es="🔥 ¡Desempate!" hy="🔥 Լրացուցիչ փուլ" />
            </button>
          ) : (
            <div className="text-xs font-bold text-slate-600">
              <EsText es="¡Gracias por jugar juntos en español!" hy="Շնորհակալություն միասին իսպաներեն խաղալու համար։" />
            </div>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white border border-sky-200 hover:bg-sky-50 text-[#0F2544] font-bold text-sm"
            >
              <EsBtnLabel es="Seguir jugando" hy="Շարունակել խաղալ" />
            </button>
            <button
              type="button"
              onClick={onNewTournament}
              className="px-4 py-2 rounded-xl bg-[#0F2544] hover:bg-slate-800 text-white font-bold text-sm"
            >
              <EsBtnLabel es="Nuevo torneo" hy="Նոր մրցաշար" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. 3-2-1 COUNTDOWN & CONFETTI CELEBRATION OVERLAYS
   ============================================================================ */
export function CountdownOverlay({ value }: { value: number | null }) {
  if (value === null) return null;
  return (
    <div className="fixed inset-0 z-50 bg-[#0F2544]/45 backdrop-blur-xs flex items-center justify-center pointer-events-none">
      <div
        key={value}
        className="w-40 h-40 rounded-3xl bg-white border-4 border-sky-400 shadow-2xl flex flex-col items-center justify-center animate-pop-in"
      >
        <div className="text-6xl font-black text-[#0F2544]">
          {value > 0 ? value : '¡YA!'}
        </div>
        {value === 0 && <div className="text-xs font-bold text-sky-700 mt-1">ՍԿՍԵՑԻՆՔ</div>}
      </div>
    </div>
  );
}

export function ConfettiOverlay({ active }: { active: boolean }) {
  if (!active) return null;
  const pieces = Array.from({ length: 34 }, (_, i) => ({
    id: i,
    left: `${(i * 29 + 7) % 98}%`,
    delay: `${(i % 7) * 0.12}s`,
    color: ['#F97316', '#EC4899', '#38BDF8', '#FACC15', '#10B981', '#8B5CF6'][i % 6],
  }));

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            left: p.left,
            animationDelay: p.delay,
            backgroundColor: p.color,
          }}
          className="absolute -top-4 w-3 h-5 rounded-xs animate-confetti"
        />
      ))}
    </div>
  );
}
