import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, Eye, Check, X, Sparkles, RefreshCw, Play } from 'lucide-react';
import { GameRuntimeProps } from './types';
import { EsText, EsBtnLabel } from './i18n';
import { soundEngine, speakSpanish } from './audio';
import { EagleSceneSvg, MysteryBoxSvg } from './scenes';
import { EAGLE_SCENES, TABOO_CARDS, WHO_AM_I_RIDDLES, EMOJI_COMBOS } from './dataA';
import {
  MISSING_TRAYS,
  LIE_SETS,
  MYSTERY_BOX_ITEMS,
  INTRUDER_SETS,
  SOUND_QUIZ_ITEMS,
  DESCRIBE_SCENES,
} from './dataB';

export function pickUnused<T extends { id: string }>(
  list: T[],
  used: string[] | undefined,
  excludeId?: string
): T {
  const usedSet = new Set(used || []);
  const fresh = list.filter((x) => !usedSet.has(x.id) && x.id !== excludeId);
  const pool = fresh.length > 0 ? fresh : list.filter((x) => x.id !== excludeId);
  const finalPool = pool.length > 0 ? pool : list;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}

/* ============================================================================
   GAME 1: 👁️ ¡OJO DE ÁGUILA!
   ============================================================================ */
export function Game1EagleEye(props: GameRuntimeProps) {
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
    onStartTimer,
    timerRunning,
  } = props;

  const [scene, setScene] = useState(() => pickUnused(EAGLE_SCENES, usedPool[1]));
  const [phase, setPhase] = useState<'study' | 'quiz'>('study');
  const [studyLeft, setStudyLeft] = useState(10);
  const [reviewImage, setReviewImage] = useState(false);
  const [answeredMap, setAnsweredMap] = useState<Record<number, boolean>>({});

  const questions = useMemo(() => {
    const q = [
      {
        qEs: '¿De qué color era la puerta?',
        qHy: 'Ի՞նչ գույնի էր դուռը։',
        ansEs: scene.doorColorEs,
        ansHy: scene.doorColorHy,
        opts: [
          { es: scene.doorColorEs, hy: scene.doorColorHy, ok: true },
          { es: scene.doorColorEs === 'roja' ? 'azul' : 'roja', hy: scene.doorColorEs === 'roja' ? 'կապույտ' : 'կարմիր', ok: false },
          { es: scene.doorColorEs === 'verde' ? 'amarilla' : 'verde', hy: scene.doorColorEs === 'verde' ? 'դեղին' : 'կանաչ', ok: false },
        ],
      },
      {
        qEs: '¿Cuántas personas había en la escena?',
        qHy: 'Քանի՞ մարդ կար տեսարանում։',
        ansEs: `${scene.peopleCount} personas`,
        ansHy: `${scene.peopleCount} մարդ`,
        opts: [
          { es: `${scene.peopleCount}`, hy: `${scene.peopleCount}`, ok: true },
          { es: `${(scene.peopleCount % 5) + 1}`, hy: `${(scene.peopleCount % 5) + 1}`, ok: false },
          { es: `${((scene.peopleCount + 2) % 5) + 1}`, hy: `${((scene.peopleCount + 2) % 5) + 1}`, ok: false },
        ],
      },
      {
        qEs: '¿Dónde estaba el teléfono?',
        qHy: 'Որտե՞ղ էր հեռախոսը։',
        ansEs: scene.phonePlaceEs,
        ansHy: scene.phonePlaceHy,
        opts: [
          { es: 'Encima de la mesa', hy: 'Սեղանի վրա', ok: scene.phonePos === 'mesa' },
          { es: 'En la silla', hy: 'Աթոռի վրա', ok: scene.phonePos === 'silla' },
          { es: 'En el suelo', hy: 'Հատակին', ok: scene.phonePos === 'suelo' },
        ],
      },
      {
        qEs: '¿Había un perro en la imagen?',
        qHy: 'Նկարում շուն կա՞ր։',
        ansEs: scene.hasDog ? 'Sí, había un perro' : 'No, no había perro',
        ansHy: scene.hasDog ? 'Այո, շուն կար' : 'Ոչ, շուն չկար',
        opts: [
          { es: 'Sí, había un perro', hy: 'Այո, շուն կար', ok: scene.hasDog },
          { es: 'No, no había perro', hy: 'Ոչ, շուն չկար', ok: !scene.hasDog },
        ],
      },
      {
        qEs: '¿Qué llevaba el primer chico?',
        qHy: 'Ի՞նչ էր պահել առաջին տղան։',
        ansEs: `${scene.boyItemEmoji} ${scene.boyItemEs}`,
        ansHy: scene.boyItemHy,
        opts: [
          { es: `${scene.boyItemEmoji} ${scene.boyItemEs}`, hy: scene.boyItemHy, ok: true },
          { es: '🎩 un sombrero mágico', hy: 'կախարդական գլխարկ', ok: false },
          { es: '🍕 una caja de pizza', hy: 'պիցցայի տուփ', ok: false },
        ],
      },
    ];
    return q.map((item, idx) => ({
      ...item,
      opts: [...item.opts].sort((a, b) => ((a.es.length + idx) % 3) - ((b.es.length + idx) % 3)),
    }));
  }, [scene]);

  useEffect(() => {
    markUsedItem(1, scene.id);
    onSetTeacherAnswer({
      titleEs: `Respuestas: ${scene.placeEs}`,
      titleHy: `Պատասխաններ՝ ${scene.placeHy}`,
      lines: questions.map((q) => ({ es: `${q.qEs} → ${q.ansEs}`, hy: `${q.qHy} → ${q.ansHy}` })),
    });
  }, [scene, questions]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    const next = pickUnused(EAGLE_SCENES, usedPool[1], scene.id);
    setScene(next);
    setPhase('study');
    setStudyLeft(10);
    setReviewImage(false);
    setAnsweredMap({});
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  // 10-second study phase countdown
  useEffect(() => {
    if (phase !== 'study' || !timerRunning) return;
    if (studyLeft <= 0) {
      setPhase('quiz');
      return;
    }
    const t = window.setTimeout(() => setStudyLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, studyLeft, timerRunning]);

  const handleAnswer = (qIdx: number, ok: boolean) => {
    if (answeredMap[qIdx] !== undefined) return;
    setAnsweredMap((prev) => ({ ...prev, [qIdx]: ok }));
    if (ok) {
      onAwardPoints(1, '¡Buena memoria!', 'Հրաշալի հիշողություն', true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2544]">
          <EsText es={`Lugar: ${scene.placeEs}`} hy={`Վայրը՝ ${scene.placeHy}`} inline speakable />
          <span className="text-sky-400">·</span>
          <EsText
            es={phase === 'study' ? `Memoriza la imagen (${studyLeft}s)` : 'Responde de memoria'}
            hy={phase === 'study' ? `Հիշիր նկարը (${studyLeft}վ)` : 'Պատասխանիր հիշողությամբ'}
            inline
          />
        </div>
        <div className="flex items-center gap-2">
          {phase === 'study' ? (
            <button
              type="button"
              onClick={() => {
                if (!timerRunning) onStartTimer(true);
                setPhase('quiz');
              }}
              className="px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <EsBtnLabel es="Ir a las preguntas" hy="Անցնել հարցերին" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setReviewImage((v) => !v)}
              className="px-3.5 py-2 rounded-lg border border-sky-200 bg-sky-50 text-[#0F2544] text-xs font-semibold hover:bg-sky-100 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <EsBtnLabel
                es={reviewImage ? 'Ocultar imagen' : 'Ver imagen de nuevo'}
                hy={reviewImage ? 'Թաքցնել նկարը' : 'Կրկին դիտել նկարը'}
              />
            </button>
          )}
        </div>
      </div>

      {(phase === 'study' || reviewImage || showAnswer) && (
        <div className="space-y-2">
          {phase === 'study' && (
            <div className="h-2 w-full rounded-full bg-sky-100 overflow-hidden">
              <div
                className="h-full bg-orange-500 transition-all duration-1000"
                style={{ width: `${(studyLeft / 10) * 100}%` }}
              />
            </div>
          )}
          <EagleSceneSvg scene={scene} showHighlights={showAnswer} />
        </div>
      )}

      {(phase === 'quiz' || showAnswer) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {questions.map((q, qIdx) => {
            const state = answeredMap[qIdx];
            return (
              <div
                key={qIdx}
                className="p-3.5 rounded-xl border border-sky-200 bg-sky-50/40 space-y-2.5"
              >
                <div className="font-semibold text-sm text-[#0F2544]">
                  <EsText es={`${qIdx + 1}. ${q.qEs}`} hy={`${qIdx + 1}. ${q.qHy}`} speakable />
                </div>
                <div className="flex flex-wrap gap-2">
                  {q.opts.map((opt, oIdx) => {
                    const revealCorrect = showAnswer && opt.ok;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={state !== undefined}
                        onClick={() => handleAnswer(qIdx, opt.ok)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          revealCorrect
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : state !== undefined && opt.ok
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                            : 'bg-white text-[#0F2544] border-sky-200 hover:border-sky-400 hover:bg-sky-50'
                        }`}
                      >
                        <EsBtnLabel es={opt.es} hy={opt.hy} />
                      </button>
                    );
                  })}
                </div>
                {showAnswer && (
                  <div className="text-xs font-semibold text-emerald-700">
                    <EsText es={`Respuesta: ${q.ansEs}`} hy={`Պատասխան՝ ${q.ansHy}`} inline />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 2: 🚫 ¡PALABRA PROHIBIDA!
   ============================================================================ */
export function Game2Taboo(props: GameRuntimeProps) {
  const {
    usedPool,
    markUsedItem,
    nextSignal,
    swapSignal,
    acceptSignal,
    showAnswer,
    setShowAnswer,
    onAwardPoints,
    onWrongAttempt,
    onSetTeacherAnswer,
  } = props;

  const [card, setCard] = useState(() => pickUnused(TABOO_CARDS, usedPool[2]));
  const [solvedCount, setSolvedCount] = useState(0);

  const loadNext = () => {
    const next = pickUnused(TABOO_CARDS, usedPool[2], card.id);
    setCard(next);
    setShowAnswer(false);
  };

  useEffect(() => {
    markUsedItem(2, card.id);
    onSetTeacherAnswer({
      titleEs: `Ejemplo para: ${card.wordEs}`,
      titleHy: `Օրինակ՝ ${card.wordHy}`,
      lines: [{ es: card.exampleEs, hy: card.exampleHy }],
    });
  }, [card]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    loadNext();
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (acceptSignal === 0) return;
    setSolvedCount((c) => c + 1);
    onAwardPoints(1, '¡Palabra explicada!', 'Բառը բացատրվեց', true);
    loadNext();
  }, [acceptSignal]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <EsText
          es="Explica la palabra sin decir ninguna palabra prohibida."
          hy="Բացատրիր բառը՝ առանց արգելված բառերից որևէ մեկն ասելու։"
          inline
        />
        <span className="font-mono-timer text-sky-700">
          <EsText es={`Adivinadas: ${solvedCount}`} hy={`Գուշակված՝ ${solvedCount}`} inline />
        </span>
      </div>

      <div className="max-w-lg mx-auto rounded-2xl border border-sky-200 bg-white overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-[#0F2544] to-[#1D4ED8] text-white p-5 text-center">
          <div className="text-4xl mb-1">{card.emoji}</div>
          <div className="text-2xl font-display font-extrabold">
            <EsText
              es={card.wordEs}
              hy={card.wordHy}
              speakable
              hyClassName="text-sky-100 bg-white/15 border-white/25"
            />
          </div>
        </div>

        <div className="p-5 bg-rose-50/55 border-t border-rose-100">
          <div className="text-xs font-bold text-rose-700 mb-3">
            <EsText es="🚫 Palabras prohibidas:" hy="🚫 Արգելված բառեր՝" inline />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {card.forbidden.map((f, i) => (
              <div
                key={i}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-rose-200 text-rose-800 font-semibold text-sm text-center"
              >
                <EsText es={f.es} hy={f.hy} speakable />
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-white border-t border-sky-100 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSolvedCount((c) => c + 1);
              onAwardPoints(1, '¡Excelente explicación!', 'Հրաշալի բացատրություն', true);
              loadNext();
            }}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <EsBtnLabel es="¡Adivinada! +1" hy="Գուշակվեց +1" />
          </button>
          <button
            type="button"
            onClick={() => {
              onWrongAttempt();
              loadNext();
            }}
            className="px-4 py-2.5 rounded-xl bg-rose-100 text-rose-800 font-semibold text-sm hover:bg-rose-200 transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <EsBtnLabel es="Palabra prohibida / Pasar" hy="Արգելված բառ / Բաց թողնել" />
          </button>
        </div>
      </div>

      {showAnswer && (
        <div className="max-w-lg mx-auto p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 animate-pop-in">
          <div className="text-xs font-bold text-emerald-700 mb-1">
            <EsText es="Ejemplo de buena explicación:" hy="Լավ բացատրության օրինակ՝" inline />
          </div>
          <EsText es={card.exampleEs} hy={card.exampleHy} speakable className="font-medium text-sm" />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 3: 🎭 ¿QUIÉN SOY?
   ============================================================================ */
export function Game3WhoAmI(props: GameRuntimeProps) {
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

  const [riddle, setRiddle] = useState(() => pickUnused(WHO_AM_I_RIDDLES, usedPool[3]));
  const [clueCount, setClueCount] = useState(1);
  const [solved, setSolved] = useState(false);

  const potentialPoints = Math.max(1, 5 - clueCount);

  useEffect(() => {
    markUsedItem(3, riddle.id);
    onSetTeacherAnswer({
      titleEs: `Respuesta: ${riddle.emoji} ${riddle.answerEs}`,
      titleHy: `Պատասխան՝ ${riddle.answerHy}`,
      lines: riddle.clues.map((c) => ({ es: c.es, hy: c.hy })),
    });
  }, [riddle]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setRiddle(pickUnused(WHO_AM_I_RIDDLES, usedPool[3], riddle.id));
    setClueCount(1);
    setSolved(false);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (hintSignal > 0) setClueCount((c) => Math.min(riddle.clues.length, c + 1));
  }, [hintSignal, riddle.clues.length]);

  const handleGuess = (optEs: string) => {
    if (solved) return;
    if (optEs === riddle.answerEs) {
      setSolved(true);
      onAwardPoints(potentialPoints, `¡Correcto! (+${potentialPoints} pts)`, `Ճիշտ է (+${potentialPoints})`, true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-sky-800">
          <EsText es={`Categoría: ${riddle.categoryEs}`} hy={`Կատեգորիա՝ ${riddle.categoryHy}`} inline />
        </span>
        <span className="font-mono-timer font-bold text-amber-700">
          <EsText
            es={`Valor actual: ${potentialPoints} pts`}
            hy={`Ընթացիկ արժեքը՝ ${potentialPoints} միավոր`}
            inline
          />
        </span>
      </div>

      <div className="space-y-2.5">
        {riddle.clues.slice(0, showAnswer ? 4 : clueCount).map((c, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 flex items-start gap-3 animate-pop-in"
          >
            <span className="w-7 h-7 rounded-lg bg-[#0F2544] text-white text-xs font-bold flex items-center justify-center shrink-0">
              {idx + 1}
            </span>
            <EsText es={c.es} hy={c.hy} speakable className="font-medium text-[#0F2544]" />
          </div>
        ))}
      </div>

      {clueCount < riddle.clues.length && !solved && !showAnswer && (
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setClueCount((c) => Math.min(riddle.clues.length, c + 1));
          }}
          className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 font-semibold text-sm hover:bg-amber-200 transition-colors cursor-pointer"
        >
          <EsBtnLabel es={`Abrir pista ${clueCount + 1}`} hy={`Բացել հուշում ${clueCount + 1}`} />
        </button>
      )}

      <div className="grid grid-cols-2 gap-3 pt-1">
        {riddle.options.map((opt, idx) => {
          const isRight = opt.es === riddle.answerEs;
          const highlight = (solved || showAnswer) && isRight;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleGuess(opt.es)}
              className={`p-3.5 rounded-xl border text-left font-semibold transition-all cursor-pointer ${
                highlight
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white border-sky-200 text-[#0F2544] hover:border-sky-400 hover:bg-sky-50'
              }`}
            >
              <EsBtnLabel es={opt.es} hy={opt.hy} className="items-start" />
            </button>
          );
        })}
      </div>

      {(solved || showAnswer) && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 animate-pop-in">
          <span className="text-3xl">{riddle.emoji}</span>
          <EsText
            es={`¡Soy ${riddle.answerEs}!`}
            hy={`Ես ${riddle.answerHy} եմ։`}
            speakable
            className="text-lg font-display font-bold text-emerald-900"
          />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 4: 😀 DESCIFRA LOS EMOJIS (105 COMBOS)
   ============================================================================ */
export function Game4Emojis(props: GameRuntimeProps) {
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
    voiceTranscript,
    clearVoiceTranscript,
  } = props;

  const [combo, setCombo] = useState(() => pickUnused(EMOJI_COMBOS, usedPool[4]));
  const [streak, setStreak] = useState(0);

  const nextCombo = () => {
    setCombo(pickUnused(EMOJI_COMBOS, usedPool[4], combo.id));
    setShowAnswer(false);
    clearVoiceTranscript();
  };

  useEffect(() => {
    markUsedItem(4, combo.id);
    onSetTeacherAnswer({
      titleEs: `Frase modelo (${combo.emojis})`,
      titleHy: `Օրինակ նախադասություն`,
      lines: [{ es: combo.es, hy: combo.hy }],
    });
  }, [combo]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    nextCombo();
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (acceptSignal === 0) return;
    setStreak((s) => s + 1);
    onAwardPoints(1, '¡Frase genial!', 'Հրաշալի նախադասություն', true);
    nextCombo();
  }, [acceptSignal]);

  return (
    <div className="space-y-5 text-center">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <EsText
          es="Inventa una frase en español que explique estos emojis."
          hy="Կազմիր իսպաներեն նախադասություն այս էմոջիներով։"
          inline
        />
        <span className="font-mono-timer text-sky-800">
          <EsText es={`Descifrados: ${streak} · 105 disponibles`} hy={`Վերծանված՝ ${streak}`} inline />
        </span>
      </div>

      <div className="py-8 px-4 rounded-2xl bg-gradient-to-b from-sky-50 to-white border border-sky-200 shadow-sm">
        <div className="text-5xl md:text-6xl tracking-widest select-none animate-pop-in">
          {combo.emojis}
        </div>
      </div>

      {voiceTranscript && (
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm text-[#0F2544]">
          <span className="font-bold text-sky-700 mr-2">🎤</span>
          {voiceTranscript}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setStreak((s) => s + 1);
            onAwardPoints(1, '¡Emoji descifrado!', 'Էմոջին վերծանվեց', true);
            nextCombo();
          }}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <EsBtnLabel es="¡Frase correcta! +1" hy="Ճիշտ նախադասություն +1" />
        </button>
        <button
          type="button"
          onClick={nextCombo}
          className="px-4 py-2.5 rounded-xl border border-sky-200 bg-white text-[#0F2544] font-semibold text-sm hover:bg-sky-50 transition-colors inline-flex items-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <EsBtnLabel es="Siguiente combinación" hy="Հաջորդ համադրությունը" />
        </button>
      </div>

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 animate-pop-in">
          <EsText es={combo.es} hy={combo.hy} speakable className="font-semibold text-base" />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 5: 🎒 ¿QUÉ HA DESAPARECIDO?
   ============================================================================ */
export function Game5Missing(props: GameRuntimeProps) {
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
  } = props;

  const [tray, setTray] = useState(() => pickUnused(MISSING_TRAYS, usedPool[5]));
  const [phase, setPhase] = useState<'memorize' | 'find'>('memorize');
  const [countdown, setCountdown] = useState(6);
  const [missingIndexes, setMissingIndexes] = useState<number[]>([1]);
  const [foundEs, setFoundEs] = useState<string[]>([]);

  const initTray = (t: typeof tray) => {
    setTray(t);
    setPhase('memorize');
    setCountdown(6);
    const idxs: number[] = [];
    while (idxs.length < t.missingCount) {
      const r = Math.floor(Math.random() * t.items.length);
      if (!idxs.includes(r)) idxs.push(r);
    }
    setMissingIndexes(idxs);
    setFoundEs([]);
    setShowAnswer(false);
  };

  useEffect(() => {
    const idxs: number[] = [];
    while (idxs.length < tray.missingCount) {
      const r = Math.floor(Math.random() * tray.items.length);
      if (!idxs.includes(r)) idxs.push(r);
    }
    setMissingIndexes(idxs);
  }, []);

  const missingItems = useMemo(
    () => missingIndexes.map((idx) => tray.items[idx]).filter(Boolean),
    [tray, missingIndexes]
  );

  useEffect(() => {
    markUsedItem(5, tray.id);
    onSetTeacherAnswer({
      titleEs: `Objetos desaparecidos (${tray.themeEs})`,
      titleHy: `Անհետացած առարկաները (${tray.themeHy})`,
      lines: missingItems.map((m) => ({ es: `${m.emoji} ${m.es}`, hy: m.hy })),
    });
  }, [tray, missingItems]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    initTray(pickUnused(MISSING_TRAYS, usedPool[5], tray.id));
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (phase !== 'memorize' || !timerRunning) return;
    if (countdown <= 0) {
      setPhase('find');
      return;
    }
    const id = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, countdown, timerRunning]);

  const handlePickMissing = (itemEs: string) => {
    if (foundEs.includes(itemEs)) return;
    const isMissing = missingItems.some((m) => m.es === itemEs);
    if (isMissing) {
      setFoundEs((prev) => [...prev, itemEs]);
      onAwardPoints(1, `¡Sí! Faltaba ${itemEs}`, `Այո, բացակայում էր`, true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <EsText
          es={`Tema: ${tray.themeEs} · Faltan ${tray.missingCount}`}
          hy={`Թեման՝ ${tray.themeHy} · Պակասում է ${tray.missingCount}`}
          inline
          className="font-semibold text-[#0F2544]"
        />
        {phase === 'memorize' && (
          <button
            type="button"
            onClick={() => setPhase('find')}
            className="px-3.5 py-1.5 rounded-lg bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600 cursor-pointer"
          >
            <EsBtnLabel es={`Ocultar ahora (${countdown}s)`} hy={`Թաքցնել հիմա (${countdown}վ)`} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {tray.items.map((item, idx) => {
          const isMissing = missingIndexes.includes(idx);
          const isFound = foundEs.includes(item.es);
          const hiddenNow = phase === 'find' && isMissing && !isFound && !showAnswer;

          if (hiddenNow) {
            return (
              <div
                key={idx}
                className="h-24 rounded-xl border-2 border-dashed border-sky-300 bg-sky-50/70 flex flex-col items-center justify-center text-sky-500 font-display font-bold text-xl"
              >
                ?
              </div>
            );
          }

          return (
            <div
              key={idx}
              className={`h-24 rounded-xl border p-2 flex flex-col items-center justify-center text-center transition-all ${
                (isMissing && (showAnswer || isFound))
                  ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300 animate-pop-in'
                  : 'bg-white border-sky-200'
              }`}
            >
              <span className="text-3xl">{item.emoji}</span>
              <EsText es={item.es} hy={item.hy} className="text-xs font-semibold text-[#0F2544] mt-1" />
            </div>
          );
        })}
      </div>

      {phase === 'find' && (
        <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2">
          <div className="text-xs font-bold text-sky-900">
            <EsText
              es="¿Cuál desapareció? Nómbralo en español o selecciónalo abajo:"
              hy="Ո՞րն անհետացավ։ Ասա իսպաներեն կամ ընտրիր ներքևում՝"
              inline
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {tray.items.map((it, idx) => {
              const found = foundEs.includes(it.es);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePickMissing(it.es)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    found
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white border-sky-200 text-[#0F2544] hover:bg-sky-100'
                  }`}
                >
                  <EsBtnLabel es={it.es} hy={it.hy} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 6: 🤥 ¡DETECTA LA MENTIRA!
   ============================================================================ */
export function Game6LieDetector(props: GameRuntimeProps) {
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

  const [item, setItem] = useState(() => pickUnused(LIE_SETS, usedPool[6]));
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);

  useEffect(() => {
    markUsedItem(6, item.id);
    const lie = item.statements.find((s) => s.isLie);
    onSetTeacherAnswer({
      titleEs: 'La mentira es:',
      titleHy: 'Սուտը սա է՝',
      lines: [
        { es: lie?.es || '', hy: lie?.hy || '' },
        { es: item.reasonEs, hy: item.reasonHy },
      ],
    });
  }, [item]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setItem(pickUnused(LIE_SETS, usedPool[6], item.id));
    setPickedIdx(null);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  const handleSelect = (idx: number) => {
    if (pickedIdx !== null) return;
    setPickedIdx(idx);
    if (item.statements[idx].isLie) {
      onAwardPoints(1, '¡Mentira detectada!', 'Սուտը բացահայտվեց', true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-sm font-semibold text-slate-600">
        <EsText
          es="Dos frases son verdad y una es mentira. ¡Descubre la mentira y explica por qué!"
          hy="Երկու նախադասությունները ճիշտ են, իսկ մեկը՝ սուտ։ Գտիր սուտը և բացատրիր՝ ինչու։"
          inline
        />
      </div>

      <div className="space-y-3">
        {item.statements.map((st, idx) => {
          const revealed = pickedIdx !== null || showAnswer;
          const isPicked = pickedIdx === idx;
          let style = 'bg-white border-sky-200 hover:border-sky-400 hover:bg-sky-50/60';
          if (revealed && st.isLie) {
            style = 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200';
          } else if (isPicked && !st.isLie) {
            style = 'bg-rose-50 border-rose-400';
          }

          return (
            <div
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${style}`}
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-sky-100 text-[#0F2544] font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <EsText es={st.es} hy={st.hy} speakable stopPropagation className="font-semibold text-[#0F2544]" />
              </div>
              {revealed && st.isLie && (
                <span className="text-xs font-bold text-emerald-700 shrink-0">
                  <EsText es="🤥 ¡Mentira!" hy="Սուտ" inline />
                </span>
              )}
            </div>
          );
        })}
      </div>

      {(pickedIdx !== null || showAnswer) && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3 animate-pop-in">
          <EsText
            es={`Explicación: ${item.reasonEs}`}
            hy={`Բացատրություն՝ ${item.reasonHy}`}
            speakable
            className="text-sm font-medium text-amber-950"
          />
          <button
            type="button"
            onClick={() => onAwardPoints(1, '+1 por explicar en español', '+1 բացատրելու համար', false)}
            className="px-3.5 py-2 rounded-lg bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700 cursor-pointer shrink-0"
          >
            <EsBtnLabel es="+1 Buena explicación" hy="+1 Լավ բացատրություն" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 7: 🎁 LA CAJA MISTERIOSA
   ============================================================================ */
export function Game7MysteryBox(props: GameRuntimeProps) {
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

  const [item, setItem] = useState(() => pickUnused(MYSTERY_BOX_ITEMS, usedPool[7]));
  const [clueCount, setClueCount] = useState(1);
  const [opened, setOpened] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    markUsedItem(7, item.id);
    onSetTeacherAnswer({
      titleEs: `Dentro de la caja: ${item.emoji} ${item.answerEs}`,
      titleHy: `Տուփի ներսում՝ ${item.answerHy}`,
      lines: item.clues,
    });
  }, [item]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setItem(pickUnused(MYSTERY_BOX_ITEMS, usedPool[7], item.id));
    setClueCount(1);
    setOpened(false);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (hintSignal > 0) revealClue();
  }, [hintSignal]);

  const revealClue = () => {
    setShaking(true);
    soundEngine.playClick();
    setTimeout(() => setShaking(false), 550);
    setClueCount((c) => Math.min(item.clues.length, c + 1));
  };

  const handleGuess = (optEs: string) => {
    if (opened) return;
    if (optEs === item.answerEs) {
      setOpened(true);
      soundEngine.playBoxOpen();
      const pts = Math.max(1, 5 - clueCount);
      onAwardPoints(pts, `¡Caja abierta! (+${pts})`, `Տուփը բացվեց (+${pts})`, true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
      <div className="md:col-span-5 flex flex-col items-center justify-center p-4 rounded-2xl bg-sky-50/60 border border-sky-200">
        <MysteryBoxSvg
          opened={opened || showAnswer}
          shaking={shaking}
          emoji={item.emoji}
          onClick={() => !opened && revealClue()}
        />
        {(opened || showAnswer) ? (
          <div className="mt-2 text-center animate-pop-in">
            <EsText
              es={item.answerEs}
              hy={item.answerHy}
              speakable
              className="text-xl font-display font-bold text-emerald-700"
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={revealClue}
            disabled={clueCount >= item.clues.length}
            className="mt-2 px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-semibold hover:bg-amber-600 disabled:opacity-50 cursor-pointer"
          >
            <EsBtnLabel
              es={clueCount < item.clues.length ? `Abrir pista (${clueCount}/${item.clues.length})` : 'Todas las pistas abiertas'}
              hy={clueCount < item.clues.length ? `Բացել հուշում (${clueCount}/${item.clues.length})` : 'Բոլոր հուշումները բաց են'}
            />
          </button>
        )}
      </div>

      <div className="md:col-span-7 space-y-3">
        <div className="space-y-2">
          {item.clues.slice(0, showAnswer ? 4 : clueCount).map((c, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-white border border-sky-200 text-sm font-medium text-[#0F2544] animate-pop-in">
              <EsText es={`💡 ${c.es}`} hy={c.hy} speakable />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-2">
          {item.options.map((o, idx) => {
            const isCorrect = o.es === item.answerEs;
            const highlight = (opened || showAnswer) && isCorrect;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleGuess(o.es)}
                className={`p-3 rounded-xl border text-left font-semibold text-sm transition-all cursor-pointer ${
                  highlight
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white border-sky-200 text-[#0F2544] hover:border-sky-400 hover:bg-sky-50'
                }`}
              >
                <EsBtnLabel es={o.es} hy={o.hy} className="items-start" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 8: 🧩 ¡ENCUENTRA AL INTRUSO!
   ============================================================================ */
export function Game8Intruder(props: GameRuntimeProps) {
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

  const [setItem, setSetItem] = useState(() => pickUnused(INTRUDER_SETS, usedPool[8]));
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    markUsedItem(8, setItem.id);
    const intr = setItem.items.find((x) => x.isIntruder);
    onSetTeacherAnswer({
      titleEs: `Intruso: ${intr?.emoji} ${intr?.es}`,
      titleHy: `Ավելորդը՝ ${intr?.hy}`,
      lines: [{ es: setItem.reasonEs, hy: setItem.reasonHy }],
    });
  }, [setItem]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setSetItem(pickUnused(INTRUDER_SETS, usedPool[8], setItem.id));
    setPicked(null);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  const handleChoose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (setItem.items[idx].isIntruder) {
      onAwardPoints(1, '¡Intruso encontrado!', 'Ավելորդը գտնվեց', true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-sm font-semibold text-sky-800">
        <EsText
          es={`Grupo: ${setItem.categoryEs} — ¿Qué elemento NO pertenece aquí?`}
          hy={`Խումբ՝ ${setItem.categoryHy} — Ո՞ր տարրը այստեղ չի պատկանում։`}
          inline
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {setItem.items.map((el, idx) => {
          const reveal = picked !== null || showAnswer;
          const isHit = reveal && el.isIntruder;
          const isWrong = picked === idx && !el.isIntruder;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleChoose(idx)}
              className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                isHit
                  ? 'bg-emerald-600 text-white border-emerald-600 scale-105 shadow-md'
                  : isWrong
                  ? 'bg-rose-50 border-rose-400 text-rose-800'
                  : 'bg-white border-sky-200 text-[#0F2544] hover:border-sky-400 hover:-translate-y-0.5'
              }`}
            >
              <span className="text-4xl">{el.emoji}</span>
              <EsBtnLabel
                es={el.es}
                hy={el.hy}
                className="font-semibold text-sm"
                hyClassName={isHit ? 'text-emerald-100' : 'text-sky-700'}
              />
            </button>
          );
        })}
      </div>

      {(picked !== null || showAnswer) && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3 animate-pop-in">
          <EsText es={setItem.reasonEs} hy={setItem.reasonHy} speakable className="font-semibold text-emerald-900 text-sm" />
          <button
            type="button"
            onClick={() => onAwardPoints(1, '+1 Explicación extra', '+1 Լրացուցիչ բացատրություն', false)}
            className="px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
          >
            <EsBtnLabel es="+1 Buena explicación" hy="+1 Լավ բացատրություն" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 9: 🎧 ¿QUÉ SONIDO ES?
   ============================================================================ */
export function Game9SoundQuiz(props: GameRuntimeProps) {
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

  const [item, setItem] = useState(() => pickUnused(SOUND_QUIZ_ITEMS, usedPool[9]));
  const [playingAnim, setPlayingAnim] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [answered, setAnswered] = useState(false);

  const playIt = () => {
    setPlayingAnim(true);
    soundEngine.playQuizSound(item.soundKey);
    window.setTimeout(() => setPlayingAnim(false), 1400);
  };

  useEffect(() => {
    markUsedItem(9, item.id);
    onSetTeacherAnswer({
      titleEs: `Sonido: ${item.emoji} ${item.answerEs}`,
      titleHy: `Ձայնը՝ ${item.answerHy}`,
      lines: [{ es: item.hintEs, hy: item.hintHy }],
    });
  }, [item]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setItem(pickUnused(SOUND_QUIZ_ITEMS, usedPool[9], item.id));
    setShowHint(false);
    setAnswered(false);
    setShowAnswer(false);
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (hintSignal > 0) setShowHint(true);
  }, [hintSignal]);

  const handleOption = (es: string) => {
    if (answered) return;
    setAnswered(true);
    if (es === item.answerEs) {
      onAwardPoints(1, '¡Oído perfecto!', 'Հիանալի լսողություն', true);
    } else {
      onWrongAttempt();
    }
  };

  return (
    <div className="space-y-5">
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0F2544] to-[#1E3A8A] text-white flex flex-col items-center gap-4">
        <div className="flex items-end gap-1.5 h-12">
          {[18, 34, 24, 42, 28, 46, 22, 38, 26, 32, 20].map((h, i) => (
            <div
              key={i}
              className="w-2 rounded-full bg-sky-300 transition-all duration-150"
              style={{
                height: playingAnim ? `${Math.max(10, ((h * (i + 2)) % 44) + 6)}px` : '10px',
                opacity: playingAnim ? 1 : 0.45,
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={playIt}
          className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-display font-bold text-base inline-flex items-center gap-2 shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <Play className="w-5 h-5 fill-current" />
          <EsBtnLabel es="Reproducir sonido" hy="Լսել ձայնը" hyClassName="text-orange-100" />
        </button>

        {showHint && (
          <div className="text-xs text-sky-100 bg-white/10 px-3 py-1.5 rounded-lg">
            <EsText es={`💡 Pista: ${item.hintEs}`} hy={item.hintHy} inline hyClassName="text-sky-900" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {item.options.map((opt, idx) => {
          const isCorrect = opt.es === item.answerEs;
          const highlight = (answered || showAnswer) && isCorrect;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleOption(opt.es)}
              className={`p-3.5 rounded-xl border text-left font-semibold text-sm transition-all cursor-pointer ${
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

      {(answered || showAnswer) && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 animate-pop-in">
          <span className="text-4xl">{item.emoji}</span>
          <EsText
            es={`Sonido: ${item.answerEs}`}
            hy={`Ձայնը՝ ${item.answerHy}`}
            speakable
            className="text-lg font-display font-bold text-emerald-900"
          />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 10: 🖼️ ¡DESCRIBE LA IMAGEN!
   ============================================================================ */
export function Game10DescribeImage(props: GameRuntimeProps) {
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
    voiceTranscript,
    clearVoiceTranscript,
  } = props;

  const [item, setItem] = useState(() => pickUnused(DESCRIBE_SCENES, usedPool[10]));
  const [sentencesCount, setSentencesCount] = useState(0);

  useEffect(() => {
    markUsedItem(10, item.id);
    onSetTeacherAnswer({
      titleEs: `Frases ejemplo: ${item.titleEs}`,
      titleHy: `Օրինակ նախադասություններ`,
      lines: item.sampleSentences,
    });
  }, [item]);

  useEffect(() => {
    if (nextSignal === 0 && swapSignal === 0) return;
    setItem(pickUnused(DESCRIBE_SCENES, usedPool[10], item.id));
    setSentencesCount(0);
    setShowAnswer(false);
    clearVoiceTranscript();
  }, [nextSignal, swapSignal]);

  useEffect(() => {
    if (acceptSignal === 0) return;
    setSentencesCount((c) => c + 1);
    onAwardPoints(1, '+1 Frase correcta', '+1 Ճիշտ նախադասություն', true);
  }, [acceptSignal]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <EsText es={item.titleEs} hy={item.titleHy} speakable className="font-display font-bold text-lg text-[#0F2544]" />
        <div className="flex items-center gap-3">
          <span className="font-mono-timer font-bold text-sky-800 text-sm">
            <EsText es={`Frases aceptadas: ${sentencesCount}`} hy={`Ընդունված նախադասություններ՝ ${sentencesCount}`} inline />
          </span>
          <button
            type="button"
            onClick={() => {
              setSentencesCount((c) => c + 1);
              onAwardPoints(1, '+1 Frase aceptada', '+1 Նախադասություն', true);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <EsBtnLabel es="+1 Frase correcta" hy="+1 Ճիշտ նախադասություն" />
          </button>
        </div>
      </div>

      <EagleSceneSvg scene={item.scene} showHighlights={false} />

      {voiceTranscript && (
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sm text-[#0F2544]">
          <span className="font-bold text-sky-700 mr-2">🎤</span>
          {voiceTranscript}
        </div>
      )}

      {showAnswer && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 animate-pop-in">
          <div className="text-xs font-bold text-emerald-800">
            <EsText es="10 ejemplos de frases sobre esta escena:" hy="10 օրինակ նախադասություն այս տեսարանի մասին՝" inline />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {item.sampleSentences.map((s, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-white border border-emerald-200 text-xs">
                <EsText es={`${idx + 1}. ${s.es}`} hy={s.hy} speakable />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
