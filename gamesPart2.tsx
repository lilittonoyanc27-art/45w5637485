import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Check,
  Sparkles,
  Plus,
  Trash2,
  Send,
  Tv,
  Search,
  EyeOff,
} from 'lucide-react';
import { GameRuntimeProps, PlayerId } from './types';
import { EsText, EsBtnLabel } from './i18n';
import { soundEngine, normalizeSpanish } from './audio';
import { SpotDiffCanvas } from './scenes';
import { pickUnused } from './gamesPart1';
import {
  SPOT_DIFF_PAIRS,
  WHEEL_SEGMENTS,
  WORD_CHAIN_STARTERS,
  WORD_CHAIN_BANK,
  ISLAND_SCENARIOS,
  MOVIE_RIDDLES,
  SECRET_MAPS,
} from './dataC';
import { TV_TOPICS, MEMORY_SEQUENCES, WOULD_YOU_RATHER, DETECTIVE_CASES } from './dataD';

/* ============================================================================
   GAME 11: 🔍 ¡ENCUENTRA LAS DIFERENCIAS! (FLAGSHIP · 32 PAIRS)
   ============================================================================ */
export function Game11SpotDiff(props: GameRuntimeProps) {
  const {
    activePlayer,
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onWrongAttempt,
    onMarkTurnDone,
    onSetTeacherAnswer,
    onStartTimer,
    timerRunning,
  } = props;

  const [difficulty, setDifficulty] = useState<'todas' | 'facil' | 'media' | 'dificil'>('todas');
  const [deductPenalty, setDeductPenalty] = useState(true);
  const [zoomed, setZoomed] = useState(false);

  // Separate hidden pairs per player so Player 2 never sees their image early!
  const pickPairByDiff = useCallback(
    (diff: typeof difficulty, excludeIds: string[]) => {
      const pool =
        diff === 'todas'
          ? SPOT_DIFF_PAIRS
          : SPOT_DIFF_PAIRS.filter((p) => p.difficulty === diff);
      const used = [...(usedPool[11] || []), ...excludeIds];
      return pickUnused(pool, used);
    },
    [usedPool]
  );

  const [pairByPlayer, setPairByPlayer] = useState<Record<PlayerId, (typeof SPOT_DIFF_PAIRS)[0]>>(() => {
    const p1 = pickUnused(SPOT_DIFF_PAIRS, usedPool[11]);
    const p2 = pickUnused(SPOT_DIFF_PAIRS, [...(usedPool[11] || []), p1.id], p1.id);
    return { razmik: p1, gayane: p2 };
  });

  const [revealedCurtain, setRevealedCurtain] = useState<Record<PlayerId, boolean>>({
    razmik: true,
    gayane: false,
  });
  const [foundByPlayer, setFoundByPlayer] = useState<Record<PlayerId, string[]>>({
    razmik: [],
    gayane: [],
  });
  const [wrongClicks, setWrongClicks] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [lastFoundDesc, setLastFoundDesc] = useState<{ es: string; hy: string } | null>(null);

  const pair = pairByPlayer[activePlayer];
  const foundIds = foundByPlayer[activePlayer];
  const isVisible = revealedCurtain[activePlayer];

  useEffect(() => {
    markUsedItem(11, pair.id);
    onSetTeacherAnswer({
      titleEs: `Diferencias (${pair.titleEs}): ${pair.diffs.length}`,
      titleHy: `Տարբերություններ (${pair.titleHy})՝ ${pair.diffs.length}`,
      lines: pair.diffs.map((d, i) => ({ es: `${i + 1}. ${d.descEs}`, hy: `${i + 1}. ${d.descHy}` })),
    });
  }, [pair]);

  const loadNewPairForCurrent = (diff = difficulty) => {
    const otherPlayer: PlayerId = activePlayer === 'razmik' ? 'gayane' : 'razmik';
    const next = pickPairByDiff(diff, [pair.id, pairByPlayer[otherPlayer].id]);
    setPairByPlayer((prev) => ({ ...prev, [activePlayer]: next }));
    setFoundByPlayer((prev) => ({ ...prev, [activePlayer]: [] }));
    setLastFoundDesc(null);
    setShowAnswer(false);
  };

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    loadNewPairForCurrent();
  }, [nextSignal, swapSignal]);

  const handleSceneClick = (svgX: number, svgY: number, variant: 'A' | 'B') => {
    if (!isVisible) return;
    // Check if click matches any unfound difference
    const hit = pair.diffs.find((d) => {
      const cx = d.x + (variant === 'B' && d.dxB ? d.dxB : 0);
      const cy = d.y + (variant === 'B' && d.dyB ? d.dyB : 0);
      const dist = Math.hypot(svgX - cx, svgY - cy);
      return dist <= Math.max(30, d.r + 6);
    });

    if (hit) {
      if (foundIds.includes(hit.id)) {
        // Already found — do not award duplicate points
        soundEngine.playClick();
        return;
      }
      const nextFound = [...foundIds, hit.id];
      setFoundByPlayer((prev) => ({ ...prev, [activePlayer]: nextFound }));
      setLastFoundDesc({ es: hit.descEs, hy: hit.descHy });
      onAwardPoints(1, '¡Diferencia encontrada!', 'Տարբերությունը գտնվեց', true);
      if (nextFound.length === pair.diffs.length) {
        soundEngine.playApplause();
        onMarkTurnDone();
      }
    } else {
      const wid = Date.now() + Math.random();
      setWrongClicks((prev) => [...prev, { id: wid, x: svgX, y: svgY }]);
      setTimeout(() => {
        setWrongClicks((prev) => prev.filter((w) => w.id !== wid));
      }, 650);
      onWrongAttempt(deductPenalty ? 2 : 0);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <EsText
            es={pair.titleEs}
            hy={pair.titleHy}
            speakable
            className="font-display font-bold text-[#0F2544]"
          />
          <span className="text-sky-400">·</span>
          <span className="font-mono-timer font-bold text-emerald-700">
            <EsText
              es={`Diferencias encontradas: ${foundIds.length}/${pair.diffs.length}`}
              hy={`Գտնված տարբերություններ՝ ${foundIds.length}/${pair.diffs.length}`}
              inline
            />
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1 bg-sky-100/80 p-1 rounded-lg">
            {(['todas', 'facil', 'media', 'dificil'] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  setDifficulty(lv);
                  loadNewPairForCurrent(lv);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  difficulty === lv
                    ? 'bg-white text-[#0F2544] shadow-sm'
                    : 'text-sky-800 hover:text-[#0F2544]'
                }`}
              >
                <EsBtnLabel
                  es={lv === 'todas' ? 'Todas' : lv === 'facil' ? 'Fácil' : lv === 'media' ? 'Media' : 'Difícil'}
                  hy={lv === 'todas' ? 'Բոլորը' : lv === 'facil' ? 'Հեշտ' : lv === 'media' ? 'Միջին' : 'Դժվար'}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDeductPenalty((p) => !p)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              deductPenalty
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-sky-200 text-slate-600'
            }`}
          >
            <EsBtnLabel es={deductPenalty ? 'Error: -2s' : 'Error: 0s'} hy={deductPenalty ? 'Սխալ՝ -2վ' : 'Սխալ՝ 0վ'} />
          </button>

          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="px-2.5 py-1.5 rounded-lg border border-sky-200 bg-white text-[#0F2544] text-xs font-semibold hover:bg-sky-50 inline-flex items-center gap-1 cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            <EsBtnLabel es={zoomed ? 'Normal' : 'Ampliar'} hy={zoomed ? 'Սովորական' : 'Մեծացնել'} />
          </button>

          <button
            type="button"
            onClick={() => loadNewPairForCurrent()}
            className="px-3 py-1.5 rounded-lg bg-[#0F2544] text-white text-xs font-semibold hover:bg-sky-900 cursor-pointer"
          >
            <EsBtnLabel es="Siguiente pareja" hy="Հաջորդ զույգը" />
          </button>
        </div>
      </div>

      {/* Privacy Curtain for Player 2 until ready */}
      {!isVisible ? (
        <div className="p-10 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/70 text-center space-y-4">
          <EyeOff className="w-10 h-10 mx-auto text-sky-600" />
          <div className="text-lg font-display font-bold text-[#0F2544]">
            <EsText
              es={`Turno de ${activePlayer === 'razmik' ? 'Razmik' : 'Gayane'}: tus imágenes nuevas están ocultas`}
              hy={`${activePlayer === 'razmik' ? 'Ռազմիկի' : 'Գայանեի'} հերթն է՝ նոր նկարները թաքցված են`}
              inline
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setRevealedCurtain((prev) => ({ ...prev, [activePlayer]: true }));
              if (!timerRunning) onStartTimer(false);
            }}
            className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-base shadow-sm cursor-pointer"
          >
            <EsBtnLabel es="Mostrar mis imágenes y empezar" hy="Ցույց տալ նկարները և սկսել" />
          </button>
        </div>
      ) : (
        <div
          className={
            zoomed
              ? 'fixed inset-4 z-50 bg-white/95 backdrop-blur-sm rounded-2xl border border-sky-300 shadow-2xl p-4 overflow-auto flex flex-col justify-center gap-3'
              : ''
          }
        >
          {zoomed && (
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-lg text-[#0F2544]">
                {pair.titleEs} — {foundIds.length}/{pair.diffs.length}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="px-4 py-2 rounded-lg bg-[#0F2544] text-white text-xs font-semibold cursor-pointer"
              >
                <EsBtnLabel es="Cerrar zoom" hy="Փակել մեծացումը" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <SpotDiffCanvas
              pair={pair}
              variant="A"
              label="Imagen A"
              foundIds={foundIds}
              showAllSolution={showAnswer}
              wrongClicks={wrongClicks}
              onSceneClick={(x, y) => handleSceneClick(x, y, 'A')}
            />
            <SpotDiffCanvas
              pair={pair}
              variant="B"
              label="Imagen B"
              foundIds={foundIds}
              showAllSolution={showAnswer}
              wrongClicks={wrongClicks}
              onSceneClick={(x, y) => handleSceneClick(x, y, 'B')}
            />
          </div>
        </div>
      )}

      {/* Found feedback + Spanish speaking bonus */}
      {lastFoundDesc && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 animate-pop-in">
          <EsText es={`✅ ${lastFoundDesc.es}`} hy={lastFoundDesc.hy} speakable className="text-sm font-semibold text-emerald-900" />
          <button
            type="button"
            onClick={() => onAwardPoints(1, '+1 Descripción en español', '+1 Իսպաներեն նկարագրություն', false)}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer shrink-0"
          >
            <EsBtnLabel es="+1 Por describirla en español" hy="+1 Իսպաներեն նկարագրելու համար" />
          </button>
        </div>
      )}

      {/* Full solution panel when Ver respuesta is active */}
      {showAnswer && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2 animate-pop-in">
          <div className="text-xs font-bold text-amber-900">
            <EsText es="Todas las diferencias marcadas en las imágenes:" hy="Բոլոր տարբերությունները նշված են նկարներում՝" inline />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {pair.diffs.map((d, idx) => (
              <div key={d.id} className="p-2 rounded-lg bg-white border border-amber-200 text-xs">
                <EsText es={`${idx + 1}. ${d.descEs}`} hy={d.descHy} speakable />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 12: 🎡 LA RULETA DE LOS RETOS
   ============================================================================ */
export function Game12Wheel(props: GameRuntimeProps) {
  const {
    nextSignal,
    swapSignal,
    acceptSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onStartTimer,
    onSetTeacherAnswer,
  } = props;

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [promptVariant, setPromptVariant] = useState(0);

  const selectedSeg = selectedIdx !== null ? WHEEL_SEGMENTS[selectedIdx] : null;
  const currentPrompt = selectedSeg ? selectedSeg.prompts[promptVariant % selectedSeg.prompts.length] : null;

  useEffect(() => {
    if (!currentPrompt || !selectedSeg) return;
    onSetTeacherAnswer({
      titleEs: `Ejemplo (${selectedSeg.labelEs})`,
      titleHy: `Օրինակ (${selectedSeg.labelHy})`,
      lines: [{ es: currentPrompt.exampleEs, hy: currentPrompt.exampleHy }],
    });
  }, [selectedSeg, currentPrompt]);

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setShowAnswer(false);
    const chosen = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const segAngle = 360 / WHEEL_SEGMENTS.length;
    const targetDeg = 360 * 5 + (360 - chosen * segAngle - segAngle / 2);
    setRotation((prev) => prev + targetDeg - (prev % 360));

    // Wheel ticking audio
    let ticks = 0;
    const tickIv = window.setInterval(() => {
      soundEngine.playWheelTick();
      ticks++;
      if (ticks > 16) clearInterval(tickIv);
    }, 150);

    window.setTimeout(() => {
      clearInterval(tickIv);
      setSpinning(false);
      setSelectedIdx(chosen);
      setPromptVariant((v) => v + 1);
      soundEngine.playBonus();
      onStartTimer(true);
    }, 2800);
  };

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    spinWheel();
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (acceptSignal === 0 || !currentPrompt) return;
    onAwardPoints(2, '¡Reto completado!', 'Փորձությունը կատարվեց', true);
  }, [acceptSignal]);

  const segCount = WHEEL_SEGMENTS.length;
  const sliceAngle = (2 * Math.PI) / segCount;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-6 flex flex-col items-center gap-3">
        <div className="relative">
          {/* Pointer triangle */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-[#0F2544]" />
          <svg
            viewBox="0 0 320 320"
            width="280"
            height="280"
            className="drop-shadow-md"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? 'transform 2.8s cubic-bezier(0.15, 0.85, 0.25, 1)' : 'none',
            }}
          >
            <g transform="translate(160, 160)">
              {WHEEL_SEGMENTS.map((seg, idx) => {
                const start = idx * sliceAngle - Math.PI / 2;
                const end = start + sliceAngle;
                const x1 = Math.cos(start) * 148;
                const y1 = Math.sin(start) * 148;
                const x2 = Math.cos(end) * 148;
                const y2 = Math.sin(end) * 148;
                const midDeg = (idx + 0.5) * (360 / segCount) - 90;
                return (
                  <g key={seg.id}>
                    <path
                      d={`M0,0 L${x1},${y1} A148,148 0 0,1 ${x2},${y2} Z`}
                      fill={seg.color}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x="92"
                      y="4"
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="700"
                      fill="#FFFFFF"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      transform={`rotate(${midDeg})`}
                    >
                      {seg.labelEs.slice(0, 16)}
                    </text>
                  </g>
                );
              })}
              <circle r="24" fill="#FFFFFF" stroke="#0F2544" strokeWidth="4" />
              <text x="0" y="6" textAnchor="middle" fontSize="16">🎡</text>
            </g>
          </svg>
        </div>

        <button
          type="button"
          disabled={spinning}
          onClick={spinWheel}
          className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-sm inline-flex items-center gap-2 shadow-sm disabled:opacity-60 cursor-pointer"
        >
          <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
          <EsBtnLabel es={spinning ? 'Girando...' : '¡Girar la ruleta!'} hy={spinning ? 'Պտտվում է...' : 'Պտտել անիվը'} />
        </button>
      </div>

      <div className="md:col-span-6 space-y-4">
        {currentPrompt && selectedSeg ? (
          <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-3 animate-pop-in">
            <div className="text-xs font-bold text-sky-700">
              <EsText es={`Categoría: ${selectedSeg.labelEs}`} hy={`Կատեգորիա՝ ${selectedSeg.labelHy}`} inline />
            </div>
            <EsText
              es={currentPrompt.es}
              hy={currentPrompt.hy}
              speakable
              className="text-xl font-display font-bold text-[#0F2544]"
            />
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onAwardPoints(2, '¡Reto superado! +2', 'Փորձությունը հաղթահարվեց +2', true)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <EsBtnLabel es="¡Reto completado! +2" hy="Կատարված է +2" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl border-2 border-dashed border-sky-200 text-center text-slate-600">
            <EsText
              es="Pulsa el botón para girar la ruleta. Al detenerse empezará el temporizador."
              hy="Սեղմիր կոճակը անիվը պտտելու համար։ Կանգ առնելուց հետո ժամաչափը կսկսվի։"
            />
          </div>
        )}

        {showAnswer && currentPrompt && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 animate-pop-in">
            <div className="text-xs font-bold text-emerald-700 mb-1">
              <EsText es="Ejemplo de respuesta:" hy="Պատասխանի օրինակ՝" inline />
            </div>
            <EsText es={currentPrompt.exampleEs} hy={currentPrompt.exampleHy} speakable className="text-sm font-medium text-emerald-950" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 13: 🔗 CADENA DE PALABRAS
   ============================================================================ */
export function Game13WordChain(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onWrongAttempt,
    onSetTeacherAnswer,
    timerRunning,
    voiceTranscript,
    clearVoiceTranscript,
  } = props;

  const [starter, setStarter] = useState(() => pickUnused(WORD_CHAIN_STARTERS, usedPool[13]));
  const [chain, setChain] = useState<Array<{ es: string; hy?: string }>>(() => [starter]);
  const [input, setInput] = useState('');
  const [wordTimer, setWordTimer] = useState(5);
  const [feedback, setFeedback] = useState<{ es: string; hy: string; ok: boolean } | null>(null);

  const lastWord = chain[chain.length - 1].es;
  const requiredLetter = normalizeSpanish(lastWord).slice(-1);
  const suggestions = WORD_CHAIN_BANK[requiredLetter] || WORD_CHAIN_BANK['a'];

  useEffect(() => {
    markUsedItem(13, starter.id);
    onSetTeacherAnswer({
      titleEs: `Palabras que empiezan por "${requiredLetter.toUpperCase()}"`,
      titleHy: `«${requiredLetter.toUpperCase()}» տառով սկսվող բառեր`,
      lines: suggestions,
    });
  }, [starter, requiredLetter, suggestions]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    const nxt = pickUnused(WORD_CHAIN_STARTERS, usedPool[13], starter.id);
    setStarter(nxt);
    setChain([nxt]);
    setWordTimer(5);
    setFeedback(null);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  // 5-second per-word countdown
  useEffect(() => {
    if (!timerRunning) return;
    const iv = window.setInterval(() => {
      setWordTimer((prev) => {
        if (prev <= 1) {
          soundEngine.playWarningTick();
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [timerRunning, chain.length]);

  const submitWord = (raw: string) => {
    const clean = raw.trim().split(/\s+/)[0] || '';
    if (!clean) return;
    const norm = normalizeSpanish(clean);
    const already = chain.some((c) => normalizeSpanish(c.es) === norm);
    if (already) {
      setFeedback({ es: '¡Esa palabra ya está repetida!', hy: 'Այդ բառն արդեն կրկնվել է։', ok: false });
      onWrongAttempt();
      return;
    }
    if (!norm.startsWith(requiredLetter)) {
      setFeedback({
        es: `Debe empezar por la letra "${requiredLetter.toUpperCase()}".`,
        hy: `Պետք է սկսվի «${requiredLetter.toUpperCase()}» տառով։`,
        ok: false,
      });
      onWrongAttempt();
      return;
    }
    const foundDict = suggestions.find((s) => normalizeSpanish(s.es) === norm);
    setChain((prev) => [...prev, { es: clean.charAt(0).toUpperCase() + clean.slice(1), hy: foundDict?.hy }]);
    setInput('');
    setWordTimer(5);
    setFeedback({ es: '¡Cadena ampliada! +1', hy: 'Շղթան երկարացավ +1', ok: true });
    onAwardPoints(1, '¡Palabra encadenada!', 'Բառը ավելացվեց', true);
    clearVoiceTranscript();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <EsText
          es={`Siguiente palabra con la letra: ${requiredLetter.toUpperCase()}`}
          hy={`Հաջորդ բառը՝ ${requiredLetter.toUpperCase()} տառով`}
          inline
          className="font-display font-bold text-lg text-[#0F2544]"
        />
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">
            <EsText es="Tiempo por palabra:" hy="Ժամանակ մեկ բառի համար՝" inline />
          </span>
          <span className={`font-mono-timer font-bold text-base ${wordTimer <= 2 ? 'text-rose-600' : 'text-sky-700'}`}>
            {wordTimer}s
          </span>
        </div>
      </div>

      {/* Visual growing chain */}
      <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 flex flex-wrap items-center gap-2 min-h-[84px]">
        {chain.map((node, idx) => (
          <React.Fragment key={idx}>
            <div className="px-3.5 py-2 rounded-xl bg-white border border-sky-300 shadow-sm font-semibold text-[#0F2544] animate-pop-in">
              <EsText es={node.es} hy={node.hy} speakable inline />
            </div>
            {idx < chain.length - 1 && <span className="text-orange-500 font-bold">→</span>}
          </React.Fragment>
        ))}
        <span className="text-orange-500 font-bold">→</span>
        <div className="px-3.5 py-2 rounded-xl border-2 border-dashed border-orange-400 bg-orange-50 font-display font-extrabold text-orange-600">
          {requiredLetter.toUpperCase()}...
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitWord(input);
        }}
        className="flex flex-wrap gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Escribe una palabra con "${requiredLetter.toUpperCase()}"...`}
          className="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl border border-sky-300 bg-white text-[#0F2544] font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-700 inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <EsBtnLabel es="Añadir palabra" hy="Ավելացնել բառ" />
        </button>
        {voiceTranscript && (
          <button
            type="button"
            onClick={() => submitWord(voiceTranscript)}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 cursor-pointer"
          >
            🎤 {voiceTranscript.split(/\s+/)[0]}
          </button>
        )}
      </form>

      {feedback && (
        <div className={`text-sm font-semibold ${feedback.ok ? 'text-emerald-700' : 'text-rose-600'}`}>
          <EsText es={feedback.es} hy={feedback.hy} inline />
        </div>
      )}

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 animate-pop-in">
          <div className="text-xs font-bold text-emerald-800">
            <EsText es={`Posibles continuaciones con "${requiredLetter.toUpperCase()}":`} hy={`Հնարավոր շարունակություններ՝`} inline />
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setInput(s.es)}
                className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-sm font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
              >
                <EsBtnLabel es={s.es} hy={s.hy} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 14: 🏝️ LA ISLA DESIERTA
   ============================================================================ */
export function Game14Island(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onSetTeacherAnswer,
  } = props;

  const [scenario, setScenario] = useState(() => pickUnused(ISLAND_SCENARIOS, usedPool[14]));
  const [packIds, setPackIds] = useState<string[]>([]);
  const [evaluated, setEvaluated] = useState(false);

  useEffect(() => {
    markUsedItem(14, scenario.id);
    onSetTeacherAnswer({
      titleEs: `Mochila ideal (${scenario.placeEs})`,
      titleHy: `Կատարյալ ուսապարկ`,
      lines: [{ es: scenario.exampleEs, hy: scenario.exampleHy }],
    });
  }, [scenario]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setScenario(pickUnused(ISLAND_SCENARIOS, usedPool[14], scenario.id));
    setPackIds([]);
    setEvaluated(false);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  const toggleItem = (id: string) => {
    if (packIds.includes(id)) {
      setPackIds((p) => p.filter((x) => x !== id));
    } else if (packIds.length < 3) {
      soundEngine.playClick();
      setPackIds((p) => [...p, id]);
    }
  };

  const packedItems = packIds.map((id) => scenario.items.find((i) => i.id === id)!).filter(Boolean);
  const logicScore = packedItems.reduce((sum, it) => sum + it.useful, 0);

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-100 via-cyan-50 to-amber-50 border border-sky-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{scenario.emoji}</span>
          <div>
            <EsText es={scenario.placeEs} hy={scenario.placeHy} speakable className="font-display font-bold text-lg text-[#0F2544]" />
            <EsText
              es="Arrastra o pulsa 3 objetos para tu mochila y explica tu elección en español."
              hy="Քաշիր կամ սեղմիր 3 առարկա ուսապարկի համար և բացատրիր ընտրությունդ իսպաներեն։"
              className="text-xs text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* 3-slot Backpack drop zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const id = e.dataTransfer.getData('text/plain');
          if (id && !packIds.includes(id) && packIds.length < 3) toggleItem(id);
        }}
        className="p-4 rounded-2xl bg-amber-50/70 border-2 border-dashed border-amber-400"
      >
        <div className="flex items-center justify-between mb-3">
          <EsText es={`🎒 Mi mochila (${packIds.length}/3)`} hy={`Իմ ուսապարկը (${packIds.length}/3)`} inline className="font-display font-bold text-amber-900" />
          {packIds.length === 3 && !evaluated && (
            <button
              type="button"
              onClick={() => {
                setEvaluated(true);
                const pts = logicScore >= 8 ? 3 : logicScore >= 6 ? 2 : 1;
                onAwardPoints(pts, `¡Elección lógica! (+${pts})`, `Տրամաբանական ընտրություն (+${pts})`, true);
              }}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
            >
              <EsBtnLabel es="Confirmar mochila" hy="Հաստատել ուսապարկը" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((slot) => {
            const it = packedItems[slot];
            return (
              <div
                key={slot}
                onClick={() => it && toggleItem(it.id)}
                className={`h-20 rounded-xl border flex flex-col items-center justify-center cursor-pointer transition-all ${
                  it
                    ? 'bg-white border-amber-400 shadow-sm hover:bg-rose-50'
                    : 'bg-white/50 border-amber-200 text-amber-500 text-xs font-semibold'
                }`}
              >
                {it ? (
                  <>
                    <span className="text-2xl">{it.emoji}</span>
                    <EsText es={it.es} hy={it.hy} className="text-xs font-semibold text-[#0F2544]" />
                  </>
                ) : (
                  <EsText es={`Objeto ${slot + 1}`} hy={`Առարկա ${slot + 1}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 12 items grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
        {scenario.items.map((it) => {
          const picked = packIds.includes(it.id);
          const isRec = showAnswer && scenario.recommendedIds.includes(it.id);
          return (
            <div
              key={it.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', it.id)}
              onClick={() => toggleItem(it.id)}
              className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all select-none ${
                picked
                  ? 'bg-orange-500 text-white border-orange-500 scale-95'
                  : isRec
                  ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300'
                  : 'bg-white border-sky-200 hover:border-sky-400 hover:bg-sky-50'
              }`}
            >
              <div className="text-2xl">{it.emoji}</div>
              <div className="text-xs font-semibold mt-1">
                <EsBtnLabel es={it.es} hy={it.hy} hyClassName={picked ? 'text-orange-100' : 'text-sky-700'} />
              </div>
            </div>
          );
        })}
      </div>

      {evaluated && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 animate-pop-in">
          <EsText
            es={`¡Mochila lista! Nivel de supervivencia: ${logicScore}/9. Ahora explica tu elección en español.`}
            hy={`Ուսապարկը պատրաստ է։ Գոյատևման մակարդակ՝ ${logicScore}/9։ Հիմա բացատրիր ընտրությունդ իսպաներեն։`}
            inline
            className="text-sm font-semibold text-emerald-900"
          />
          <button
            type="button"
            onClick={() => onAwardPoints(1, '+1 Explicación oral', '+1 Բանավոր բացատրություն', false)}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
          >
            <EsBtnLabel es="+1 Buena explicación" hy="+1 Լավ բացատրություն" />
          </button>
        </div>
      )}

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 animate-pop-in">
          <EsText es={scenario.exampleEs} hy={scenario.exampleHy} speakable className="text-sm font-semibold text-emerald-950" />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 15: 🎬 ¡ADIVINA LA PELÍCULA!
   ============================================================================ */
export function Game15Movies(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    hintSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onWrongAttempt,
    onSetTeacherAnswer,
  } = props;

  const [movie, setMovie] = useState(() => pickUnused(MOVIE_RIDDLES, usedPool[15]));
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [solved, setSolved] = useState(false);

  const rewardPts = 4 - stage; // 3, 2, 1

  useEffect(() => {
    markUsedItem(15, movie.id);
    onSetTeacherAnswer({
      titleEs: `Película: ${movie.titleEs}`,
      titleHy: `Ֆիլմը՝ ${movie.titleHy}`,
      lines: [{ es: movie.descEs, hy: movie.descHy }],
    });
  }, [movie]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setMovie(pickUnused(MOVIE_RIDDLES, usedPool[15], movie.id));
    setStage(1);
    setSolved(false);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (hintSignal > 0) setStage((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : 3));
  }, [hintSignal]);

  const handleGuess = (es: string) => {
    if (solved) return;
    if (es === movie.titleEs) {
      setSolved(true);
      onAwardPoints(rewardPts, `¡Película correcta! (+${rewardPts})`, `Ճիշտ ֆիլմ (+${rewardPts})`, true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4 text-center">
      <div className="flex items-center justify-between text-sm">
        <EsText es="Adivina la película con las menos pistas posibles." hy="Գուշակիր ֆիլմը հնարավորինս քիչ հուշումներով։" inline className="font-semibold text-slate-600" />
        <span className="font-mono-timer font-bold text-amber-700">
          <EsText es={`Premio actual: +${rewardPts} pts`} hy={`Մրցանակ՝ +${rewardPts} միավոր`} inline />
        </span>
      </div>

      <div className="p-6 rounded-2xl bg-gradient-to-b from-sky-50 to-white border border-sky-200 space-y-3">
        <div className="text-6xl tracking-widest">{movie.emojis}</div>
        {(stage >= 2 || showAnswer) && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm font-medium text-amber-950 animate-pop-in">
            <EsText es={`🎞️ Pista visual: ${movie.visualHintEs}`} hy={movie.visualHintHy} speakable />
          </div>
        )}
        {(stage >= 3 || showAnswer) && (
          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm font-medium text-[#0F2544] animate-pop-in">
            <EsText es={`📖 Descripción: ${movie.descEs}`} hy={movie.descHy} speakable />
          </div>
        )}
        {stage < 3 && !solved && !showAnswer && (
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setStage((s) => (s + 1) as 1 | 2 | 3);
            }}
            className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 font-semibold text-xs hover:bg-amber-200 cursor-pointer"
          >
            <EsBtnLabel es="Abrir siguiente pista" hy="Բացել հաջորդ հուշումը" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
        {movie.options.map((opt, idx) => {
          const isOk = opt.es === movie.titleEs;
          const highlight = (solved || showAnswer) && isOk;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleGuess(opt.es)}
              className={`p-3.5 rounded-xl border font-semibold text-sm transition-all cursor-pointer ${
                highlight
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white border-sky-200 text-[#0F2544] hover:border-sky-400 hover:bg-sky-50'
              }`}
            >
              <EsBtnLabel es={opt.es} hy={opt.hy} className="items-start" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 16: 🗺️ EL MAPA SECRETO (INTERACTIVE LABYRINTH)
   ============================================================================ */
export function Game16SecretMap(props: GameRuntimeProps) {
  const {
    activePlayer,
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onMarkTurnDone,
    onSetTeacherAnswer,
  } = props;

  const [mapDef, setMapDef] = useState(() => pickUnused(SECRET_MAPS, usedPool[16]));
  const [pos, setPos] = useState<[number, number]>(mapDef.start);
  const [collectedBonuses, setCollectedBonuses] = useState<string[]>([]);
  const [reached, setReached] = useState(false);

  useEffect(() => {
    markUsedItem(16, mapDef.id);
    onSetTeacherAnswer({
      titleEs: mapDef.titleEs,
      titleHy: mapDef.titleHy,
      lines: mapDef.instructions,
    });
  }, [mapDef]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    const nxt = pickUnused(SECRET_MAPS, usedPool[16], mapDef.id);
    setMapDef(nxt);
    setPos(nxt.start);
    setCollectedBonuses([]);
    setReached(false);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  const isWall = useCallback(
    (x: number, y: number) => mapDef.walls.some(([wx, wy]) => wx === x && wy === y),
    [mapDef]
  );

  const move = useCallback(
    (dx: number, dy: number) => {
      if (reached) return;
      const nx = pos[0] + dx;
      const ny = pos[1] + dy;
      if (nx < 0 || nx >= mapDef.cols || ny < 0 || ny >= mapDef.rows) return;
      if (isWall(nx, ny)) {
        soundEngine.playWrong();
        return;
      }
      soundEngine.playClick();
      setPos([nx, ny]);

      const bonusKey = `${nx},${ny}`;
      if (
        mapDef.bonuses.some(([bx, by]) => bx === nx && by === ny) &&
        !collectedBonuses.includes(bonusKey)
      ) {
        setCollectedBonuses((prev) => [...prev, bonusKey]);
        onAwardPoints(1, '¡Estrella bonus recogida! +1', 'Բոնուս աստղ +1', false);
      }

      if (nx === mapDef.goal[0] && ny === mapDef.goal[1]) {
        setReached(true);
        soundEngine.playApplause();
        onAwardPoints(3, '¡Destino encontrado! +3', 'Նպատակակետը գտնվեց +3', true);
        onMarkTurnDone();
      }
    },
    [pos, mapDef, isWall, collectedBonuses, reached, onAwardPoints, onMarkTurnDone]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); move(0, -1); }
      if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); move(0, 1); }
      if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); move(-1, 0); }
      if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); move(1, 0); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <div className="lg:col-span-7 space-y-3">
        <div
          className="grid gap-1.5 p-3 rounded-2xl bg-sky-100/80 border border-sky-200"
          style={{ gridTemplateColumns: `repeat(${mapDef.cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: mapDef.rows * mapDef.cols }, (_, idx) => {
            const x = idx % mapDef.cols;
            const y = Math.floor(idx / mapDef.cols);
            const wall = isWall(x, y);
            const isPlayer = pos[0] === x && pos[1] === y;
            const isGoal = mapDef.goal[0] === x && mapDef.goal[1] === y;
            const isBonus =
              mapDef.bonuses.some(([bx, by]) => bx === x && by === y) &&
              !collectedBonuses.includes(`${x},${y}`);
            const onSolution =
              showAnswer && mapDef.solutionPath.some(([sx, sy]) => sx === x && sy === y);

            return (
              <div
                key={idx}
                className={`aspect-square rounded-lg flex items-center justify-center text-xl font-bold transition-all ${
                  wall
                    ? 'bg-[#0F2544] text-slate-500'
                    : isPlayer
                    ? activePlayer === 'razmik'
                      ? 'bg-orange-500 text-white shadow-md scale-105'
                      : 'bg-pink-500 text-white shadow-md scale-105'
                    : isGoal
                    ? 'bg-emerald-500 text-white ring-2 ring-emerald-300'
                    : onSolution
                    ? 'bg-amber-200 border-2 border-amber-500'
                    : 'bg-white border border-sky-200'
                }`}
              >
                {wall ? '🏢' : isPlayer ? (activePlayer === 'razmik' ? '⚽' : '🌸') : isGoal ? mapDef.targetEmoji : isBonus ? '⭐' : onSolution ? '•' : ''}
              </div>
            );
          })}
        </div>

        {/* On-screen controls */}
        <div className="flex items-center justify-center gap-2">
          <button type="button" onClick={() => move(-1, 0)} className="px-3.5 py-2 rounded-xl bg-white border border-sky-300 hover:bg-sky-50 font-semibold text-xs inline-flex items-center gap-1 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> <EsBtnLabel es="Izquierda" hy="Ձախ" />
          </button>
          <div className="flex flex-col gap-1.5">
            <button type="button" onClick={() => move(0, -1)} className="px-4 py-2 rounded-xl bg-white border border-sky-300 hover:bg-sky-50 font-semibold text-xs inline-flex items-center justify-center gap-1 cursor-pointer">
              <ArrowUp className="w-4 h-4" /> <EsBtnLabel es="Arriba" hy="Վերև" />
            </button>
            <button type="button" onClick={() => move(0, 1)} className="px-4 py-2 rounded-xl bg-white border border-sky-300 hover:bg-sky-50 font-semibold text-xs inline-flex items-center justify-center gap-1 cursor-pointer">
              <ArrowDown className="w-4 h-4" /> <EsBtnLabel es="Abajo" hy="Ներքև" />
            </button>
          </div>
          <button type="button" onClick={() => move(1, 0)} className="px-3.5 py-2 rounded-xl bg-white border border-sky-300 hover:bg-sky-50 font-semibold text-xs inline-flex items-center gap-1 cursor-pointer">
            <EsBtnLabel es="Derecha" hy="Աջ" /> <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-3">
        <div className="p-4 rounded-2xl bg-white border border-sky-200 space-y-2.5">
          <EsText es={mapDef.titleEs} hy={mapDef.titleHy} speakable className="font-display font-bold text-base text-[#0F2544]" />
          <div className="space-y-2">
            {mapDef.instructions.map((ins, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100 text-xs font-medium text-[#0F2544]">
                <EsText es={`${i + 1}. ${ins.es}`} hy={ins.hy} speakable />
              </div>
            ))}
          </div>
        </div>
        {reached && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 font-display font-bold text-emerald-800 animate-pop-in">
            <EsText es="🎉 ¡Llegaste al destino secreto!" hy="Դու հասար գաղտնի նպատակակետին։" />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 17: 🎤 EL PRESENTADOR DE TELEVISIÓN
   ============================================================================ */
export function Game17TvPresenter(props: GameRuntimeProps) {
  const {
    activePlayer,
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    acceptSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onSetTeacherAnswer,
    voiceTranscript,
  } = props;

  const [topic, setTopic] = useState(() => pickUnused(TV_TOPICS, usedPool[17]));
  const [sentences, setSentences] = useState(0);

  useEffect(() => {
    markUsedItem(17, topic.id);
    onSetTeacherAnswer({
      titleEs: `Guion ejemplo (${topic.categoryEs})`,
      titleHy: `Օրինակ տեքստ`,
      lines: [{ es: topic.sampleScriptEs, hy: topic.sampleScriptHy }],
    });
  }, [topic]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setTopic(pickUnused(TV_TOPICS, usedPool[17], topic.id));
    setSentences(0);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (acceptSignal === 0) return;
    setSentences((s) => s + 1);
    onAwardPoints(1, '+1 Frase de presentador', '+1 Հաղորդավարի նախադասություն', true);
  }, [acceptSignal]);

  return (
    <div className="space-y-4">
      {/* Virtual TV Studio frame */}
      <div className="rounded-2xl overflow-hidden border-2 border-[#0F2544] bg-gradient-to-br from-[#0F2544] via-[#1E3A8A] to-[#0C4A6E] text-white shadow-md">
        <div className="px-4 py-2.5 bg-black/35 flex items-center justify-between text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white tracking-wide">EN DIRECTO</span>
            <Tv className="w-4 h-4 text-sky-300" />
            <span>CANAL CAMPEONES TV</span>
          </div>
          <span className="text-sky-200">
            🎥 {activePlayer === 'razmik' ? 'Razmik' : 'Gayane'}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="text-xs font-semibold text-amber-300">
            <EsText es={topic.categoryEs} hy={topic.categoryHy} inline hyClassName="text-sky-900" />
          </div>
          <div className="text-2xl font-display font-extrabold leading-snug">
            <EsText es={topic.headlineEs} hy={topic.headlineHy} speakable hyClassName="text-sky-900" />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-sky-200">🎙️ Palabras clave:</span>
            {topic.keywords.map((kw, i) => (
              <span key={i} className="px-3 py-1 rounded-lg bg-white/15 border border-white/25 text-xs font-semibold">
                <EsText es={kw.es} hy={kw.hy} inline hyClassName="text-sky-900" />
              </span>
            ))}
          </div>
        </div>

        <div className="px-4 py-2.5 bg-amber-500 text-[#0F2544] font-bold text-xs flex items-center justify-between">
          <span>ÚLTIMA HORA · ¡HABLA EN ESPAÑOL FRENTE A LA CÁMARA!</span>
          <span className="font-mono-timer">Frases: {sentences}</span>
        </div>
      </div>

      {voiceTranscript && (
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm text-[#0F2544]">
          <span className="font-bold text-sky-700 mr-2">🎤</span>
          {voiceTranscript}
        </div>
      )}

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => {
            setSentences((s) => s + 1);
            onAwardPoints(1, '+1 Frase clara en directo', '+1 Հստակ նախադասություն', true);
          }}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 inline-flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <EsBtnLabel es="+1 Frase clara aceptada" hy="+1 Հստակ նախադասություն" />
        </button>
      </div>

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 animate-pop-in">
          <EsText es={topic.sampleScriptEs} hy={topic.sampleScriptHy} speakable className="text-sm font-semibold text-emerald-950" />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 18: 🧠 MEMORIA VISUAL (10s MEMORIZE + REORDER)
   ============================================================================ */
export function Game18VisualMemory(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onSetTeacherAnswer,
    timerRunning,
  } = props;

  const [seq, setSeq] = useState(() => pickUnused(MEMORY_SEQUENCES, usedPool[18]));
  const [phase, setPhase] = useState<'memorize' | 'rebuild' | 'done'>('memorize');
  const [secLeft, setSecLeft] = useState(10);
  const [bank, setBank] = useState(() => [...seq.items].sort(() => Math.random() - 0.5));
  const [placed, setPlaced] = useState<typeof seq.items>([]);

  const resetSeq = (s: typeof seq) => {
    setSeq(s);
    setPhase('memorize');
    setSecLeft(10);
    setBank([...s.items].sort(() => Math.random() - 0.5));
    setPlaced([]);
    setShowAnswer(false);
  };

  useEffect(() => {
    markUsedItem(18, seq.id);
    onSetTeacherAnswer({
      titleEs: seq.titleEs,
      titleHy: seq.titleHy,
      lines: seq.items.map((it, i) => ({ es: `${i + 1}. ${it.emoji} ${it.es}`, hy: `${i + 1}. ${it.hy}` })),
    });
  }, [seq]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    resetSeq(pickUnused(MEMORY_SEQUENCES, usedPool[18], seq.id));
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (phase !== 'memorize' || !timerRunning) return;
    if (secLeft <= 0) {
      setPhase('rebuild');
      return;
    }
    const id = window.setTimeout(() => setSecLeft((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, secLeft, timerRunning]);

  const pickFromBank = (item: (typeof seq.items)[0]) => {
    if (phase !== 'rebuild') return;
    soundEngine.playClick();
    setBank((b) => b.filter((x) => x.id !== item.id));
    setPlaced((p) => [...p, item]);
  };

  const removeFromPlaced = (item: (typeof seq.items)[0]) => {
    if (phase !== 'rebuild') return;
    setPlaced((p) => p.filter((x) => x.id !== item.id));
    setBank((b) => [...b, item]);
  };

  const checkOrder = () => {
    let matches = 0;
    seq.items.forEach((orig, idx) => {
      if (placed[idx]?.id === orig.id) matches++;
    });
    setPhase('done');
    if (matches > 0) {
      onAwardPoints(matches, `¡${matches} objetos en posición correcta!`, `${matches} առարկա ճիշտ տեղում`, true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <EsText es={seq.titleEs} hy={seq.titleHy} inline className="font-display font-bold text-[#0F2544]" />
        {phase === 'memorize' && (
          <button
            type="button"
            onClick={() => setPhase('rebuild')}
            className="px-3.5 py-1.5 rounded-lg bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600 cursor-pointer"
          >
            <EsBtnLabel es={`Mezclar ahora (${secLeft}s)`} hy={`Խառնել հիմա (${secLeft}վ)`} />
          </button>
        )}
      </div>

      {(phase === 'memorize' || showAnswer) && (
        <div className="space-y-2">
          <div className="text-xs font-bold text-sky-800">
            <EsText
              es={showAnswer ? 'Secuencia original:' : 'Memoriza este orden exacto:'}
              hy={showAnswer ? 'Սկզբնական հերթականությունը՝' : 'Հիշիր այս ճշգրիտ հերթականությունը՝'}
              inline
            />
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
            {seq.items.map((it, idx) => (
              <div key={it.id} className="p-2.5 rounded-xl bg-white border border-sky-200 text-center">
                <div className="text-[11px] font-bold text-sky-600 mb-1">#{idx + 1}</div>
                <div className="text-3xl">{it.emoji}</div>
                <EsText es={it.es} hy={it.hy} className="text-xs font-semibold text-[#0F2544] mt-1" />
              </div>
            ))}
          </div>
        </div>
      )}

      {phase !== 'memorize' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2">
            <div className="text-xs font-bold text-[#0F2544]">
              <EsText es="Tu secuencia ordenada (pulsa para quitar):" hy="Քո դասավորած շարքը (սեղմիր՝ հանելու համար)՝" inline />
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-2 min-h-[82px]">
              {seq.items.map((orig, idx) => {
                const chosen = placed[idx];
                const ok = phase === 'done' && chosen?.id === orig.id;
                const bad = phase === 'done' && chosen && chosen.id !== orig.id;
                return (
                  <div
                    key={idx}
                    onClick={() => chosen && removeFromPlaced(chosen)}
                    className={`p-2 rounded-xl border text-center flex flex-col items-center justify-center cursor-pointer ${
                      ok
                        ? 'bg-emerald-50 border-emerald-500'
                        : bad
                        ? 'bg-rose-50 border-rose-400'
                        : chosen
                        ? 'bg-white border-sky-300 shadow-sm'
                        : 'bg-white/50 border-dashed border-sky-300 text-sky-400'
                    }`}
                  >
                    <span className="text-[10px] font-bold">#{idx + 1}</span>
                    {chosen ? (
                      <>
                        <span className="text-2xl">{chosen.emoji}</span>
                        <span className="text-[11px] font-semibold truncate max-w-full">{chosen.es}</span>
                      </>
                    ) : (
                      <span className="text-lg">?</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {bank.length > 0 && (
            <div className="flex flex-wrap gap-2 justify-center">
              {bank.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => pickFromBank(it)}
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-sky-300 hover:border-orange-400 hover:bg-orange-50 flex items-center gap-2 font-semibold text-sm cursor-pointer shadow-sm"
                >
                  <span className="text-2xl">{it.emoji}</span>
                  <EsBtnLabel es={it.es} hy={it.hy} />
                </button>
              ))}
            </div>
          )}

          {phase === 'rebuild' && placed.length === seq.items.length && (
            <div className="text-center">
              <button
                type="button"
                onClick={checkOrder}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-display font-bold text-sm hover:bg-emerald-700 cursor-pointer"
              >
                <EsBtnLabel es="Comprobar orden" hy="Ստուգել հերթականությունը" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 19: 🤔 ¿QUÉ PREFIERES?
   ============================================================================ */
export function Game19WouldYouRather(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    acceptSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onSetTeacherAnswer,
  } = props;

  const [card, setCard] = useState(() => pickUnused(WOULD_YOU_RATHER, usedPool[19]));
  const [choice, setChoice] = useState<'A' | 'B' | null>(null);

  useEffect(() => {
    markUsedItem(19, card.id);
    onSetTeacherAnswer({
      titleEs: 'Ejemplo de respuesta:',
      titleHy: 'Պատասխանի օրինակ՝',
      lines: [{ es: card.exampleEs, hy: card.exampleHy }],
    });
  }, [card]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setCard(pickUnused(WOULD_YOU_RATHER, usedPool[19], card.id));
    setChoice(null);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (acceptSignal === 0) return;
    onAwardPoints(1, '¡Buena opinión en español!', 'Հիանալի կարծիք իսպաներենով', true);
  }, [acceptSignal]);

  return (
    <div className="space-y-4">
      <div className="text-center text-sm font-semibold text-slate-600">
        <EsText es="Elige una tarjeta y explica en español por qué la prefieres." hy="Ընտրիր մեկ քարտ և իսպաներեն բացատրիր՝ ինչու ես նախընտրում։" inline />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setChoice('A');
          }}
          className={`p-6 rounded-2xl border-2 text-center flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${
            choice === 'A'
              ? 'bg-orange-50 border-orange-500 shadow-md scale-[1.01]'
              : 'bg-white border-sky-200 hover:border-orange-300'
          }`}
        >
          <span className="text-5xl">{card.aEmoji}</span>
          <EsBtnLabel es={card.aEs} hy={card.aHy} className="text-lg font-display font-bold text-[#0F2544]" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setChoice('B');
          }}
          className={`p-6 rounded-2xl border-2 text-center flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${
            choice === 'B'
              ? 'bg-pink-50 border-pink-500 shadow-md scale-[1.01]'
              : 'bg-white border-sky-200 hover:border-pink-300'
          }`}
        >
          <span className="text-5xl">{card.bEmoji}</span>
          <EsBtnLabel es={card.bEs} hy={card.bHy} className="text-lg font-display font-bold text-[#0F2544]" />
        </button>
      </div>

      {choice && (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onAwardPoints(1, '¡Explicación clara! +1', 'Հստակ բացատրություն +1', true)}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 inline-flex items-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <EsBtnLabel es="Aceptar explicación +1" hy="Ընդունել բացատրությունը +1" />
          </button>
        </div>
      )}

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 animate-pop-in">
          <EsText es={card.exampleEs} hy={card.exampleHy} speakable className="text-sm font-semibold text-emerald-950" />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 20: 🕵️ EL DETECTIVE
   ============================================================================ */
export function Game20Detective(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onWrongAttempt,
    onSetTeacherAnswer,
  } = props;

  const [detCase, setDetCase] = useState(() => pickUnused(DETECTIVE_CASES, usedPool[20]));
  const [openedClues, setOpenedClues] = useState<number[]>([0]);
  const [pickedSuspect, setPickedSuspect] = useState<string | null>(null);

  useEffect(() => {
    markUsedItem(20, detCase.id);
    onSetTeacherAnswer({
      titleEs: detCase.questionEs,
      titleHy: detCase.questionHy,
      lines: [{ es: detCase.solutionEs, hy: detCase.solutionHy }],
    });
  }, [detCase]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setDetCase(pickUnused(DETECTIVE_CASES, usedPool[20], detCase.id));
    setOpenedClues([0]);
    setPickedSuspect(null);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  const handleAccuse = (id: string) => {
    if (pickedSuspect) return;
    setPickedSuspect(id);
    if (id === detCase.culpritId) {
      onAwardPoints(3, '¡Caso resuelto! +3', 'Գործը բացահայտվեց +3', true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl bg-[#0F2544] text-white space-y-1">
        <div className="text-xs font-semibold text-sky-300">
          <EsText es={`📍 ${detCase.placeEs}`} hy={detCase.placeHy} inline hyClassName="text-sky-900" />
        </div>
        <div className="text-xl font-display font-bold">
          <EsText es={detCase.questionEs} hy={detCase.questionHy} speakable hyClassName="text-sky-900" />
        </div>
      </div>

      {/* Clickable Evidence Clues */}
      <div className="space-y-2">
        <div className="text-xs font-bold text-sky-900 flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5" />
          <EsText es="Haz clic en cada objeto para investigar las pistas:" hy="Սեղմիր առարկաների վրա՝ ապացույցները ուսումնասիրելու համար՝" inline />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {detCase.clues.map((c, idx) => {
            const isOpen = openedClues.includes(idx) || showAnswer;
            return (
              <div
                key={idx}
                onClick={() => {
                  soundEngine.playClick();
                  if (!openedClues.includes(idx)) setOpenedClues((p) => [...p, idx]);
                }}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isOpen ? 'bg-amber-50/70 border-amber-300' : 'bg-white border-sky-200 hover:border-sky-400'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm text-[#0F2544] mb-1">
                  <span className="text-2xl">{c.emoji}</span>
                  <EsText es={c.nameEs} hy={c.nameHy} stopPropagation inline />
                </div>
                {isOpen ? (
                  <EsText es={c.textEs} hy={c.textHy} speakable stopPropagation className="text-xs text-slate-700" />
                ) : (
                  <div className="text-xs text-sky-600 font-semibold">
                    <EsText es="Pulsa para examinar" hy="Սեղմիր՝ ստուգելու համար" inline />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Suspects & Dialogues */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {detCase.suspects.map((s) => {
          const isCulprit = s.id === detCase.culpritId;
          const reveal = pickedSuspect !== null || showAnswer;
          return (
            <div
              key={s.id}
              className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                reveal && isCulprit
                  ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200'
                  : pickedSuspect === s.id
                  ? 'bg-rose-50 border-rose-400'
                  : 'bg-white border-sky-200'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{s.emoji}</span>
                  <EsText es={s.nameEs} hy={s.nameHy} className="font-display font-bold text-[#0F2544]" />
                </div>
                <EsText es={`«${s.quoteEs}»`} hy={s.quoteHy} speakable className="text-xs text-slate-700 italic" />
              </div>
              <button
                type="button"
                disabled={pickedSuspect !== null}
                onClick={() => handleAccuse(s.id)}
                className="w-full py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
              >
                <EsBtnLabel es="Elegir solución" hy="Ընտրել լուծումը" />
              </button>
            </div>
          );
        })}
      </div>

      {(pickedSuspect !== null || showAnswer) && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 animate-pop-in">
          <EsText es={`🔍 ${detCase.solutionEs}`} hy={detCase.solutionHy} speakable className="text-sm font-semibold text-emerald-950" />
        </div>
      )}
    </div>
  );
}
