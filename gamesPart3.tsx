import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Flame,
  KeyRound,
  MapPin,
  MessageCircle,
  Mic,
  Phone,
  ShoppingBasket,
  Sparkles,
  StickyNote,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { GameRuntimeProps } from './types';
import { EsBtnLabel, EsText } from './i18n';
import { soundEngine, speakSpanish, normalizeSpanish } from './audio';
import { EscapeHotspotId, EscapeRoomSvg } from './scenes';
import {
  BOMB_CATEGORIES,
  MARKET_MISSIONS,
  MARKET_PRODUCTS,
  MEMORY_SEQUENCES,
  STORY_SETS,
  WHAT_IF_SCENARIOS,
} from './dataD';
import {
  CITY_MISSIONS,
  CITY_NODES,
  ESCAPE_ROOMS,
  PHONE_CASES,
  STROOP_COLORS,
  UPSIDE_DOWN_SCENES,
} from './dataE';
import { EMOJI_COMBOS, WHO_AM_I_RIDDLES } from './dataA';
import { INTRUDER_SETS } from './dataB';
import { WHEEL_SEGMENTS } from './dataC';
import {
  Game1EagleEye,
  Game2Taboo,
  Game3WhoAmI,
  Game4Emojis,
  Game5Missing,
  Game6LieDetector,
  Game7MysteryBox,
  Game8Intruder,
  Game9SoundQuiz,
  Game10DescribeImage,
  pickUnused,
} from './gamesPart1';
import {
  Game11SpotDiff,
  Game12Wheel,
  Game13WordChain,
  Game14Island,
  Game15Movies,
  Game16SecretMap,
  Game17TvPresenter,
  Game18VisualMemory,
  Game19WouldYouRather,
  Game20Detective,
} from './gamesPart2';

/* ============================================================================
   GAME 21: COMPRA INTELIGENTE (INTERACTIVE SUPERMARKET + BUDGET)
   ============================================================================ */
export function Game21Supermarket(props: GameRuntimeProps) {
  const [mission, setMission] = useState(() => pickUnused(MARKET_MISSIONS, props.usedPool[21] || []));
  const [basket, setBasket] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<{ es: string; hy: string; ok: boolean } | null>(null);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(MARKET_MISSIONS, props.usedPool[21] || [], exclude);
    setMission(next);
    setBasket([]);
    setSolved(false);
    setFeedback(null);
    props.setShowAnswer(false);
    props.markUsedItem(21, next.id);
  };

  useEffect(() => {
    props.markUsedItem(21, mission.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(mission.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  const basketProducts = useMemo(
    () => basket.map((id) => MARKET_PRODUCTS.find((p) => p.id === id)!).filter(Boolean),
    [basket]
  );
  const totalCost = useMemo(() => basketProducts.reduce((s, p) => s + p.price, 0), [basketProducts]);
  const remaining = mission.budget - totalCost;

  useEffect(() => {
    const exItems = mission.exampleBasketIds
      .map((id) => MARKET_PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
    const exCost = exItems.reduce((s, p) => s + (p?.price || 0), 0);
    props.onSetTeacherAnswer({
      titleEs: 'Ejemplo de compra perfecta',
      titleHy: 'Կատարյալ գնման օրինակ',
      lines: [
        {
          es: `${exItems.map((p) => `${p!.emoji} ${p!.es} (${p!.price} €)`).join(' + ')} = ${exCost} €`,
          hy: `${exItems.map((p) => `${p!.emoji} ${p!.hy} (${p!.price} €)`).join(' + ')} = ${exCost} €`,
        },
      ],
    });
  }, [mission, props.onSetTeacherAnswer]);

  const toggleProduct = (id: string) => {
    if (solved) return;
    soundEngine.playClick();
    setFeedback(null);
    setBasket((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const checkPurchase = () => {
    if (solved) return;
    if (totalCost > mission.budget) {
      soundEngine.playWrong();
      props.onWrongAttempt(0);
      setFeedback({
        es: 'Has superado el presupuesto. Quita algún producto.',
        hy: 'Գերազանցել ես բյուջեն։ Հանիր որևէ ապրանք։',
        ok: false,
      });
      return;
    }
    const r = mission.rule;
    const countTag = (t: string) => basketProducts.filter((p) => p.tag === t).length;
    const okFruits = !r.minFruits || countTag('fruta') >= r.minFruits;
    const okBreakfast = !r.minBreakfast || countTag('desayuno') >= r.minBreakfast;
    const okDinner = !r.minDinner || countTag('cena') >= r.minDinner;
    const okDrinks = !r.minDrinks || countTag('bebida') >= r.minDrinks;
    const okSweets = !r.minSweets || countTag('dulce') >= r.minSweets;
    const okCheapest = !r.mustIncludeCheapest || basket.includes('p13');
    const okMinItems = !r.minItems || basket.length >= r.minItems;

    if (okFruits && okBreakfast && okDinner && okDrinks && okSweets && okCheapest && okMinItems) {
      setSolved(true);
      props.onAwardPoints(3, '¡Compra inteligente completada!', 'Խելացի գնումը կատարված է։', true);
      props.onMarkTurnDone();
      setFeedback({
        es: `¡Compra perfecta! Gastaste ${totalCost} € de ${mission.budget} €.`,
        hy: `Կատարյալ գնում։ Ծախսեցիր ${totalCost} €՝ ${mission.budget} €-ից։`,
        ok: true,
      });
    } else {
      soundEngine.playWrong();
      props.onWrongAttempt(0);
      setFeedback({
        es: 'Aún falta algún requisito de la misión. ¡Revisa tu cesta!',
        hy: 'Առաքելության որևէ պայման դեռ պակասում է։ Ստուգիր զամբյուղը։',
        ok: false,
      });
    }
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && !solved) {
      setSolved(true);
      props.onAwardPoints(2, 'Compra aceptada', 'Գնումն ընդունված է', true);
      props.onMarkTurnDone();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  const budgetPct = Math.min(100, Math.round((totalCost / Math.max(1, mission.budget)) * 100));

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1">
            <EsText es="Misión del supermercado" hy="Սուպերմարկետի առաջադրանք" />
          </div>
          <div className="text-base sm:text-lg font-bold text-[#0F2544]">
            <EsText es={mission.taskEs} hy={mission.taskHy} speakable />
          </div>
        </div>
        <div className="shrink-0 bg-white border border-sky-200 rounded-xl px-4 py-2 text-right">
          <div className="text-xs font-semibold text-slate-500">
            <EsText es="Presupuesto restante" hy="Մնացած բյուջե" />
          </div>
          <div className={`text-2xl font-extrabold font-mono ${remaining < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {remaining} € <span className="text-xs font-semibold text-slate-400">/ {mission.budget} €</span>
          </div>
        </div>
      </div>

      {/* Budget Progress Bar */}
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
        <div
          className={`h-full transition-all duration-300 ${remaining < 0 ? 'bg-rose-500' : 'bg-emerald-500'}`}
          style={{ width: `${budgetPct}%` }}
        />
      </div>

      {/* Supermarket Shelves */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {MARKET_PRODUCTS.map((p) => {
          const inBasket = basket.includes(p.id);
          const isSuggested = props.showAnswer && mission.exampleBasketIds.includes(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => toggleProduct(p.id)}
              className={`p-2.5 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                inBasket
                  ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                  : isSuggested
                  ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-200'
                  : 'border-sky-100 bg-white hover:border-sky-300'
              }`}
            >
              <span className="text-2xl shrink-0">{p.emoji}</span>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#0F2544] leading-tight">
                  <EsText es={p.es} hy={p.hy} inline />
                </div>
                <div className="text-xs font-extrabold text-sky-700 font-mono">{p.price} €</div>
              </div>
              {inBasket && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Basket Summary & Pay Button */}
      <div className="bg-white border border-sky-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <ShoppingBasket className="w-5 h-5 text-sky-600" />
          <span className="text-sm font-bold text-[#0F2544]">
            <EsText es={`Cesta (${basket.length}):`} hy={`Զամբյուղ (${basket.length})՝`} inline />
          </span>
          {basketProducts.length === 0 ? (
            <span className="text-xs text-slate-400">
              <EsText es="Haz clic en los productos para añadirlos" hy="Սեղմիր ապրանքների վրա՝ ավելացնելու համար" inline />
            </span>
          ) : (
            basketProducts.map((p) => (
              <span key={p.id} className="text-xs font-semibold bg-sky-50 border border-sky-200 px-2 py-1 rounded-lg">
                {p.emoji} {p.price}€
              </span>
            ))
          )}
        </div>
        <button
          type="button"
          onClick={checkPurchase}
          disabled={solved || basket.length === 0}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 text-white font-bold text-sm shadow-sm transition-colors"
        >
          <EsBtnLabel es={`Pagar (${totalCost} €)`} hy={`Վճարել (${totalCost} €)`} />
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-xl border text-sm font-bold ${
            feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-rose-50 border-rose-300 text-rose-800'
          }`}
        >
          <EsText es={feedback.es} hy={feedback.hy} />
        </div>
      )}

      {props.showAnswer && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-sm">
          <div className="font-bold text-amber-900 mb-1">
            <EsText es="Ejemplo de cesta ganadora (resaltada en dorado):" hy="Հաղթող զամբյուղի օրինակ (նշված է ոսկեգույնով)՝" />
          </div>
          <div className="flex flex-wrap gap-2">
            {mission.exampleBasketIds.map((id) => {
              const p = MARKET_PRODUCTS.find((x) => x.id === id);
              if (!p) return null;
              return (
                <span key={id} className="bg-white border border-amber-200 px-2.5 py-1 rounded-lg text-xs font-bold">
                  {p.emoji} <EsText es={`${p.es} (${p.price} €)`} hy={`${p.hy} (${p.price} €)`} inline />
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 22: CONSTRUYE UNA HISTORIA (5 REORDERABLE STORY CARDS)
   ============================================================================ */
export function Game22StoryBuilder(props: GameRuntimeProps) {
  const [story, setStory] = useState(() => pickUnused(STORY_SETS, props.usedPool[22] || []));
  const [cards, setCards] = useState(() => story.cards);
  const [usedIds, setUsedIds] = useState<string[]>([]);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(STORY_SETS, props.usedPool[22] || [], exclude);
    setStory(next);
    setCards(next.cards);
    setUsedIds([]);
    props.setShowAnswer(false);
    props.markUsedItem(22, next.id);
  };

  useEffect(() => {
    props.markUsedItem(22, story.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(story.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: 'Ejemplo de historia completa',
      titleHy: 'Ամբողջական պատմության օրինակ',
      lines: [{ es: story.exampleEs, hy: story.exampleHy }],
    });
  }, [story, props.onSetTeacherAnswer]);

  const moveCard = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= cards.length) return;
    soundEngine.playClick();
    setCards((prev) => {
      const next = [...prev];
      const tmp = next[index];
      next[index] = next[target];
      next[target] = tmp;
      return next;
    });
  };

  const toggleUsed = (id: string) => {
    if (usedIds.includes(id)) return;
    setUsedIds((prev) => {
      const next = [...prev, id];
      if (next.length === cards.length) {
        props.onAwardPoints(2, '¡Historia completa con los 5 elementos!', 'Ամբողջական պատմություն 5 տարրերով։', true);
        props.onMarkTurnDone();
      } else {
        props.onAwardPoints(1, 'Elemento usado en la historia', 'Տարրը օգտագործված է պատմության մեջ', true);
      }
      return next;
    });
  };

  useEffect(() => {
    if (props.acceptSignal > 0) {
      props.onAwardPoints(3, '¡Historia fantástica!', 'Հրաշալի պատմություն։', true);
      props.onMarkTurnDone();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="text-sm font-semibold text-sky-700">
          <EsText
            es="Ordena las tarjetas como quieras, cuenta tu historia en español y marca cada elemento usado:"
            hy="Դասավորիր քարտերը քո ցանկությամբ, պատմիր իսպաներեն և նշիր օգտագործված յուրաքանչյուր տարրը՝"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {cards.map((c, idx) => {
          const done = usedIds.includes(c.id);
          return (
            <div
              key={c.id}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center justify-between gap-2 transition-all ${
                done ? 'border-emerald-400 bg-emerald-50' : 'border-sky-200 bg-white shadow-sm'
              }`}
            >
              <div className="w-full flex items-center justify-between">
                <span className="text-xs font-extrabold text-sky-700 bg-sky-100 w-6 h-6 rounded-full inline-flex items-center justify-center">
                  {idx + 1}
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => moveCard(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Mover a la izquierda"
                    className="p-1 rounded-md border border-slate-200 hover:bg-sky-50 disabled:opacity-30"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCard(idx, 1)}
                    disabled={idx === cards.length - 1}
                    aria-label="Mover a la derecha"
                    className="p-1 rounded-md border border-slate-200 hover:bg-sky-50 disabled:opacity-30"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-5xl my-1">{c.emoji}</div>
              <div className="text-sm font-bold text-[#0F2544] text-center">
                <EsText es={c.es} hy={c.hy} speakable />
              </div>

              <button
                type="button"
                onClick={() => toggleUsed(c.id)}
                disabled={done}
                className={`w-full py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  done
                    ? 'bg-emerald-600 text-white'
                    : 'bg-sky-100 hover:bg-sky-200 text-sky-900'
                }`}
              >
                <EsBtnLabel es={done ? '✓ Usado' : '+ Usar (+1)'} hy={done ? '✓ Օգտագործված' : '+ Օգտագործել'} />
              </button>
            </div>
          );
        })}
      </div>

      {props.voiceTranscript && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-sm text-[#0F2544]">
          <span className="font-bold text-sky-700 mr-2">🎙️</span>
          {props.voiceTranscript}
        </div>
      )}

      {props.showAnswer && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4">
          <div className="text-xs font-bold uppercase text-amber-800 mb-1">
            <EsText es="Ejemplo de buena historia:" hy="Լավ պատմության օրինակ՝" />
          </div>
          <div className="text-base font-semibold text-[#0F2544]">
            <EsText es={story.exampleEs} hy={story.exampleHy} speakable />
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 23: LA BOMBA DE PALABRAS (5-SECOND PASSING BOMB)
   ============================================================================ */
export function Game23WordBomb(props: GameRuntimeProps) {
  const [cat, setCat] = useState(() => pickUnused(BOMB_CATEGORIES, props.usedPool[23] || []));
  const [words, setWords] = useState<Array<{ word: string; player: 'razmik' | 'gayane' }>>([]);
  const [input, setInput] = useState('');
  const [fuseMs, setFuseMs] = useState(5000);
  const [exploded, setExploded] = useState(false);
  const [dupMsg, setDupMsg] = useState(false);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(BOMB_CATEGORIES, props.usedPool[23] || [], exclude);
    setCat(next);
    setWords([]);
    setInput('');
    setFuseMs(5000);
    setExploded(false);
    setDupMsg(false);
    props.setShowAnswer(false);
    props.markUsedItem(23, next.id);
  };

  useEffect(() => {
    props.markUsedItem(23, cat.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(cat.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: `Ejemplos para: ${cat.es}`,
      titleHy: `Օրինակներ՝ ${cat.hy}`,
      lines: cat.examples,
    });
  }, [cat, props.onSetTeacherAnswer]);

  // 5-second fuse countdown while timer runs
  useEffect(() => {
    if (!props.timerRunning || exploded) return;
    const id = window.setInterval(() => {
      setFuseMs((prev) => {
        if (prev <= 100) {
          setExploded(true);
          soundEngine.playTimeUp();
          props.onWrongAttempt(0);
          props.onPauseTimer();
          return 0;
        }
        if (prev % 1000 < 100 && prev <= 3100) {
          soundEngine.playWarningTick();
        }
        return prev - 100;
      });
    }, 100);
    return () => clearInterval(id);
  }, [props.timerRunning, exploded, props.onWrongAttempt, props.onPauseTimer]);

  const submitWord = (rawWord?: string) => {
    if (exploded) return;
    const text = (rawWord ?? input).trim() || `Palabra #${words.length + 1}`;
    const norm = normalizeSpanish(text);
    if (rawWord !== '' && words.some((w) => normalizeSpanish(w.word) === norm)) {
      setDupMsg(true);
      soundEngine.playWrong();
      return;
    }
    setDupMsg(false);
    setWords((prev) => [...prev, { word: text, player: props.activePlayer }]);
    setInput('');
    setFuseMs(5000);
    props.onAwardPoints(1, `¡Bomba pasada! (${text})`, `Ռումբը փոխանցված է (${text})`, true);
    props.onSwitchPlayer();
    if (!props.timerRunning) props.onStartTimer(true);
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && !exploded) {
      submitWord(props.voiceTranscript || input || undefined);
      props.clearVoiceTranscript();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  const fuseSec = (fuseMs / 1000).toFixed(1);
  const danger = fuseMs <= 2000;

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-sky-50 to-orange-50 border border-sky-200 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-2 text-center md:text-left">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
            <EsText es="Categoría activa" hy="Ակտիվ կատեգորիա" />
          </div>
          <div className="text-3xl font-extrabold text-[#0F2544] flex items-center justify-center md:justify-start gap-2">
            <span>{cat.emoji}</span>
            <EsText es={cat.es} hy={cat.hy} speakable />
          </div>
          <div className="text-sm font-semibold text-slate-600">
            <EsText
              es={`Turno de ${props.activePlayer === 'razmik' ? 'Razmik (Equipo Naranja)' : 'Gayane (Equipo Rosa)'} · 5 segundos por palabra`}
              hy={`${props.activePlayer === 'razmik' ? 'Ռազմիկի հերթը (Նարնջագույն)' : 'Գայանեի հերթը (Վարդագույն)'} · 5 վայրկյան մեկ բառի համար`}
            />
          </div>
        </div>

        {/* Animated Bomb Graphic */}
        <div
          className={`relative flex flex-col items-center justify-center w-36 h-36 rounded-2xl border-2 transition-all ${
            exploded
              ? 'bg-rose-100 border-rose-500 animate-shake-box'
              : danger
              ? 'bg-amber-50 border-rose-400 animate-shake-box'
              : 'bg-white border-sky-200 shadow-sm'
          }`}
        >
          <div className="text-5xl">{exploded ? '💥' : '💣'}</div>
          <div className={`text-2xl font-black font-mono mt-1 ${exploded || danger ? 'text-rose-600' : 'text-[#0F2544]'}`}>
            {exploded ? '¡BOOM!' : `${fuseSec}s`}
          </div>
          {!exploded && (
            <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden mt-1">
              <div
                className={`h-full transition-all duration-100 ${danger ? 'bg-rose-500' : 'bg-orange-500'}`}
                style={{ width: `${(fuseMs / 5000) * 100}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Input + Quick Pass Controls */}
      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setDupMsg(false);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && input.trim()) submitWord(input);
          }}
          placeholder="Escribe una palabra en español..."
          disabled={exploded}
          className="flex-1 min-w-[200px] px-3.5 py-2.5 rounded-xl border border-sky-200 bg-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
        <button
          type="button"
          onClick={() => submitWord(input || props.voiceTranscript || undefined)}
          disabled={exploded}
          className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-45 text-white font-bold text-sm flex items-center gap-1.5 shadow-sm"
        >
          <Flame className="w-4 h-4" />
          <EsBtnLabel es="¡Pasar la bomba!" hy="Փոխանցել ռումբը" />
        </button>
        {exploded && (
          <button
            type="button"
            onClick={() => {
              setExploded(false);
              setFuseMs(5000);
              props.onStartTimer(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm"
          >
            <EsBtnLabel es="Nueva mecha (5s)" hy="Նոր պատրույգ (5վ)" />
          </button>
        )}
      </div>

      {dupMsg && (
        <div className="text-xs font-bold text-rose-600">
          <EsText es="Esa palabra ya fue dicha. ¡Di otra diferente!" hy="Այդ բառն արդեն ասվել է։ Ասա ուրիշ բառ։" />
        </div>
      )}

      {words.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {words.map((w, idx) => (
            <span
              key={idx}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                w.player === 'razmik'
                  ? 'bg-orange-50 border-orange-200 text-orange-800'
                  : 'bg-pink-50 border-pink-200 text-pink-800'
              }`}
            >
              {w.player === 'razmik' ? '⚽' : '🌸'} {w.word}
            </span>
          ))}
        </div>
      )}

      {props.showAnswer && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-3">
          <div className="text-xs font-bold text-amber-900 mb-2">
            <EsText es="Ejemplos válidos de esta categoría:" hy="Այս կատեգորիայի ճիշտ օրինակներ՝" />
          </div>
          <div className="flex flex-wrap gap-2">
            {cat.examples.map((ex, i) => (
              <span key={i} className="bg-white border border-amber-200 px-2.5 py-1 rounded-lg text-xs font-bold">
                <EsText es={ex.es} hy={ex.hy} inline speakable />
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 24: ¿QUÉ HARÍAS SI…?
   ============================================================================ */
export function Game24WhatIf(props: GameRuntimeProps) {
  const [item, setItem] = useState(() => pickUnused(WHAT_IF_SCENARIOS, props.usedPool[24] || []));
  const [answered, setAnswered] = useState(false);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(WHAT_IF_SCENARIOS, props.usedPool[24] || [], exclude);
    setItem(next);
    setAnswered(false);
    props.setShowAnswer(false);
    props.markUsedItem(24, next.id);
  };

  useEffect(() => {
    props.markUsedItem(24, item.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(item.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: 'Ejemplos de respuestas creativas',
      titleHy: 'Ստեղծագործ պատասխանների օրինակներ',
      lines: item.examples,
    });
  }, [item, props.onSetTeacherAnswer]);

  const accept = () => {
    if (answered) return;
    setAnswered(true);
    props.onAwardPoints(2, '¡Respuesta muy imaginativa!', 'Շատ ստեղծագործ պատասխան։', true);
    props.onMarkTurnDone();
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && !answered) accept();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-sky-50 via-white to-indigo-50 border border-sky-200 rounded-2xl p-6 text-center space-y-4">
        <div className="text-6xl animate-float-slow inline-block">{item.emoji}</div>
        <div className="text-2xl sm:text-3xl font-extrabold text-[#0F2544] leading-snug max-w-xl mx-auto">
          <EsText es={item.promptEs} hy={item.promptHy} speakable />
        </div>
        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={accept}
            disabled={answered}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm flex items-center gap-2 shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" />
            <EsBtnLabel es={answered ? '¡Respondido!' : 'Aceptar respuesta (+2)'} hy={answered ? 'Պատասխանված է' : 'Ընդունել պատասխանը'} />
          </button>
          <button
            type="button"
            onClick={() => loadNew(item.id)}
            className="px-4 py-2.5 rounded-xl bg-white border border-sky-200 hover:bg-sky-50 text-[#0F2544] font-bold text-sm"
          >
            <EsBtnLabel es="Otra situación" hy="Այլ իրավիճակ" />
          </button>
        </div>
      </div>

      {props.voiceTranscript && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-sm font-medium text-[#0F2544]">
          🎙️ {props.voiceTranscript}
        </div>
      )}

      {props.showAnswer && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-2">
          <div className="text-xs font-bold uppercase text-amber-900">
            <EsText es="Ejemplos de buenas respuestas:" hy="Լավ պատասխանների օրինակներ՝" />
          </div>
          {item.examples.map((ex, idx) => (
            <div key={idx} className="bg-white border border-amber-200 rounded-lg px-3 py-2 text-sm font-semibold">
              <EsText es={`${idx + 1}. ${ex.es}`} hy={`${idx + 1}. ${ex.hy}`} speakable />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 25: COLORES IMPOSIBLES (STROOP EFFECT · 4 MODES + ACCELERATING SPEED)
   ============================================================================ */
type StroopMode = 'ink' | 'word' | 'button' | 'mixed';

export function Game25StroopColors(props: GameRuntimeProps) {
  const [mode, setMode] = useState<StroopMode>('ink');
  const [streak, setStreak] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [flash, setFlash] = useState<'ok' | 'bad' | null>(null);

  const challenge = useMemo(() => {
    const wordIdx = (roundIdx * 3 + 1) % STROOP_COLORS.length;
    let inkIdx = (roundIdx * 5 + 3) % STROOP_COLORS.length;
    if (inkIdx === wordIdx) inkIdx = (inkIdx + 2) % STROOP_COLORS.length;
    const effectiveRule: 'ink' | 'word' =
      mode === 'mixed' ? (roundIdx % 2 === 0 ? 'ink' : 'word') : mode === 'word' ? 'word' : 'ink';
    return {
      wordColor: STROOP_COLORS[wordIdx],
      inkColor: STROOP_COLORS[inkIdx],
      effectiveRule,
      answer: effectiveRule === 'ink' ? STROOP_COLORS[inkIdx] : STROOP_COLORS[wordIdx],
    };
  }, [roundIdx, mode]);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) {
      setRoundIdx((r) => r + 1);
      props.setShowAnswer(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: 'Respuesta correcta de color',
      titleHy: 'Ճիշտ գույնի պատասխան',
      lines: [
        {
          es: `Color correcto: ${challenge.answer.es} (Palabra: ${challenge.wordColor.es} · Tinta: ${challenge.inkColor.es})`,
          hy: `Ճիշտ գույն՝ ${challenge.answer.hy} (Բառ՝ ${challenge.wordColor.hy} · Գույն՝ ${challenge.inkColor.hy})`,
        },
      ],
    });
  }, [challenge, props.onSetTeacherAnswer]);

  const handlePick = (key: string) => {
    if (key === challenge.answer.key) {
      setFlash('ok');
      setStreak((s) => s + 1);
      props.onAwardPoints(1, '¡Color exacto!', 'Ճիշտ գույն։', true);
      window.setTimeout(() => {
        setFlash(null);
        setRoundIdx((r) => r + 1);
      }, Math.max(140, 320 - streak * 15));
    } else {
      setFlash('bad');
      setStreak(0);
      props.onWrongAttempt(0);
      window.setTimeout(() => setFlash(null), 350);
    }
  };

  useEffect(() => {
    if (props.acceptSignal > 0) handlePick(challenge.answer.key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  const speedLevel = Math.min(5, Math.floor(streak / 3) + 1);

  return (
    <div className="space-y-4">
      {/* Mode selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['ink', 'Decir el color', 'Ասել գույնը'],
              ['word', 'Leer la palabra', 'Կարդալ բառը'],
              ['button', 'Elegir color', 'Ընտրել գույնը'],
              ['mixed', 'Modo mixto', 'Խառը ռեժիմ'],
            ] as Array<[StroopMode, string, string]>
          ).map(([m, es, hy]) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMode(m);
                setRoundIdx((r) => r + 1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                mode === m
                  ? 'bg-[#0F2544] text-white border-[#0F2544]'
                  : 'bg-white text-[#0F2544] border-sky-200 hover:bg-sky-50'
              }`}
            >
              <EsBtnLabel es={es} hy={hy} />
            </button>
          ))}
        </div>
        <div className="text-xs font-bold text-sky-800 bg-sky-50 border border-sky-200 px-3 py-1.5 rounded-lg">
          <EsText es={`Racha: ${streak} · Velocidad x${speedLevel}`} hy={`Շարք՝ ${streak} · Արագություն x${speedLevel}`} inline />
        </div>
      </div>

      {/* Main Stroop Display */}
      <div
        className={`rounded-2xl border-2 p-8 text-center transition-all ${
          flash === 'ok'
            ? 'border-emerald-400 bg-emerald-50'
            : flash === 'bad'
            ? 'border-rose-400 bg-rose-50 animate-shake-box'
            : 'border-sky-200 bg-white'
        }`}
      >
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          {challenge.effectiveRule === 'ink' ? (
            <EsText es="¡ELIGE EL COLOR DE LAS LETRAS!" hy="ԸՆՏՐԻՐ ՏԱՌԵՐԻ ԳՈՒՅՆԸ" />
          ) : (
            <EsText es="¡LEE LA PALABRA ESCRITA!" hy="ԿԱՐԴԱ ԳՐՎԱԾ ԲԱՌԸ" />
          )}
        </div>
        <div
          className="text-5xl sm:text-6xl font-black tracking-wide select-none cursor-pointer"
          style={{ color: challenge.inkColor.hex }}
          onClick={() => speakSpanish(challenge.wordColor.es.toLowerCase())}
        >
          {challenge.wordColor.es}
        </div>
        <div className="mt-2 text-xs text-slate-500">
          <EsText es={`Palabra: ${challenge.wordColor.es}`} hy={`Բառ՝ ${challenge.wordColor.hy}`} inline />
        </div>
      </div>

      {/* 8 Color Choice Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {STROOP_COLORS.map((c) => {
          const isSol = props.showAnswer && c.key === challenge.answer.key;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => handlePick(c.key)}
              className={`p-3 rounded-xl border-2 font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 ${
                isSol
                  ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300'
                  : 'border-slate-200 bg-white hover:border-sky-400'
              }`}
            >
              <span className="w-4 h-4 rounded-full shrink-0 border border-black/15" style={{ backgroundColor: c.hex }} />
              <EsBtnLabel es={c.es} hy={c.hy} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 26: ESCAPE ROOM (6 ROOM THEMES · INTERACTIVE HOTSPOTS + SAFE + KEY)
   ============================================================================ */
export function Game26EscapeRoom(props: GameRuntimeProps) {
  const [room, setRoom] = useState(() => pickUnused(ESCAPE_ROOMS, props.usedPool[26] || []));
  const [inspected, setInspected] = useState<EscapeHotspotId[]>([]);
  const [activeSpot, setActiveSpot] = useState<EscapeHotspotId | null>(null);
  const [codeInput, setCodeInput] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  const [codeError, setCodeError] = useState(false);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(ESCAPE_ROOMS, props.usedPool[26] || [], exclude);
    setRoom(next);
    setInspected([]);
    setActiveSpot(null);
    setCodeInput('');
    setHasKey(false);
    setDoorOpen(false);
    setCodeError(false);
    props.setShowAnswer(false);
    props.markUsedItem(26, next.id);
  };

  useEffect(() => {
    props.markUsedItem(26, room.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(room.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: `Solución Escape Room · Código ${room.code}`,
      titleHy: `Գաղտնի սենյակի լուծում · Կոդ ${room.code}`,
      lines: room.solutionSteps,
    });
  }, [room, props.onSetTeacherAnswer]);

  useEffect(() => {
    if (props.hintSignal > 0) {
      setActiveSpot(room.keySpot);
      if (!inspected.includes(room.keySpot)) setInspected((p) => [...p, room.keySpot]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.hintSignal]);

  const handleSelectSpot = (id: EscapeHotspotId) => {
    soundEngine.playClick();
    setActiveSpot(id);
    if (!inspected.includes(id)) {
      setInspected((prev) => [...prev, id]);
    }
    if (id === 'door' && hasKey && !doorOpen) {
      setDoorOpen(true);
      soundEngine.playApplause();
      props.onAwardPoints(5, '¡Has escapado de la habitación!', 'Դու դուրս եկար գաղտնի սենյակից։', true);
      props.onMarkTurnDone();
    }
  };

  const tryCode = () => {
    if (codeInput.trim() === room.code) {
      setHasKey(true);
      setCodeError(false);
      soundEngine.playBoxOpen();
      props.onAwardPoints(2, '¡Caja fuerte abierta! Conseguiste la llave.', 'Պահարանը բացվեց։ Ստացար բանալին։', true);
    } else {
      setCodeError(true);
      soundEngine.playWrong();
      props.onWrongAttempt(0);
    }
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && !doorOpen) {
      setHasKey(true);
      setDoorOpen(true);
      props.onAwardPoints(4, '¡Escape completado!', 'Փախուստը հաջողվեց։', true);
      props.onMarkTurnDone();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-sky-50 border border-sky-200 rounded-xl px-4 py-2.5">
        <div className="font-bold text-[#0F2544] text-sm sm:text-base">
          🚪 <EsText es={room.roomEs} hy={room.roomHy} inline speakable />
        </div>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className={hasKey ? 'text-emerald-700' : 'text-slate-500'}>
            {hasKey ? '🔑 ' : '🔒 '}
            <EsText es={hasKey ? 'Tienes la llave' : 'Busca el código de 3 cifras'} hy={hasKey ? 'Բանալին քեզ մոտ է' : 'Գտիր 3-նիշ կոդը'} inline />
          </span>
        </div>
      </div>

      <EscapeRoomSvg
        themeColor={room.themeColor}
        wallColor={room.wallColor}
        inspected={inspected}
        hasKey={hasKey}
        doorOpen={doorOpen}
        showSolution={props.showAnswer}
        onSelectHotspot={handleSelectSpot}
      />

      {/* Clue box + Safe code keypad */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="md:col-span-2 bg-white border border-sky-200 rounded-xl p-3.5">
          <div className="text-xs font-bold uppercase text-sky-700 mb-1">
            <EsText es="Pista del objeto examinado" hy="Հետազոտված առարկայի հուշում" />
          </div>
          {activeSpot ? (
            <div className="text-sm font-semibold text-[#0F2544]">
              <EsText es={room.clues[activeSpot].es} hy={room.clues[activeSpot].hy} speakable />
            </div>
          ) : (
            <div className="text-sm text-slate-500">
              <EsText
                es="Haz clic en el armario, el cuadro, la mesa, el reloj o la caja fuerte para investigar."
                hy="Սեղմիր պահարանի, նկարի, սեղանի, ժամացույցի կամ չհրկիզվող պահարանի վրա՝ ուսումնասիրելու համար։"
              />
            </div>
          )}
        </div>

        <div className="bg-slate-50 border border-sky-200 rounded-xl p-3.5 flex flex-col justify-between gap-2">
          <div className="text-xs font-bold text-[#0F2544] flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-amber-600" />
            <EsText es="Código de la caja fuerte" hy="Պահարանի կոդը" inline />
          </div>
          {!hasKey ? (
            <div className="flex gap-1.5">
              <input
                type="text"
                maxLength={3}
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value.replace(/\D/g, ''));
                  setCodeError(false);
                }}
                placeholder="000"
                className="w-20 px-2.5 py-1.5 rounded-lg border border-sky-300 bg-white font-mono text-center font-extrabold text-base"
              />
              <button
                type="button"
                onClick={tryCode}
                className="flex-1 py-1.5 px-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
              >
                <EsBtnLabel es="Abrir" hy="Բացել" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleSelectSpot('door')}
              disabled={doorOpen}
              className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs"
            >
              <EsBtnLabel es={doorOpen ? '¡Puerta abierta!' : '🔑 Abrir la puerta'} hy={doorOpen ? 'Դուռը բաց է' : '🔑 Բացել դուռը'} />
            </button>
          )}
          {codeError && (
            <span className="text-[11px] font-bold text-rose-600">
              <EsText es="Código incorrecto, revisa los 3 números." hy="Սխալ կոդ, ստուգիր 3 թվերը։" inline />
            </span>
          )}
        </div>
      </div>

      {props.showAnswer && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-3.5 space-y-1.5">
          <div className="text-xs font-bold uppercase text-amber-900">
            <EsText es={`Solución paso a paso (Código: ${room.code}):`} hy={`Քայլ առ քայլ լուծում (Կոդ՝ ${room.code})՝`} />
          </div>
          {room.solutionSteps.map((st, idx) => (
            <div key={idx} className="text-xs font-semibold text-[#0F2544]">
              <EsText es={st.es} hy={st.hy} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 27: EL MUNDO AL REVÉS
   ============================================================================ */
export function Game27UpsideDown(props: GameRuntimeProps) {
  const [scene, setScene] = useState(() => pickUnused(UPSIDE_DOWN_SCENES, props.usedPool[27] || []));
  const [sentences, setSentences] = useState(0);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(UPSIDE_DOWN_SCENES, props.usedPool[27] || [], exclude);
    setScene(next);
    setSentences(0);
    props.setShowAnswer(false);
    props.markUsedItem(27, next.id);
  };

  useEffect(() => {
    props.markUsedItem(27, scene.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(scene.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: 'Frases de ejemplo · Mundo al revés',
      titleHy: 'Օրինակ նախադասություններ',
      lines: scene.samples,
    });
  }, [scene, props.onSetTeacherAnswer]);

  const addSentence = () => {
    setSentences((s) => s + 1);
    props.onAwardPoints(1, '¡Frase creativa en el mundo al revés!', 'Ստեղծագործ նախադասություն։', true);
  };

  useEffect(() => {
    if (props.acceptSignal > 0) addSentence();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-purple-50 via-white to-sky-50 border border-sky-200 rounded-2xl p-6 text-center space-y-4">
        <div className="text-5xl sm:text-6xl tracking-widest">{scene.emojis}</div>
        <div className="text-2xl sm:text-3xl font-extrabold text-[#0F2544]">
          <EsText es={scene.titleEs} hy={scene.titleHy} speakable />
        </div>
        <div className="text-sm font-semibold text-slate-600">
          <EsText
            es="Imagina y describe en español qué pasa en este mundo al revés."
            hy="Պատկերացրու և իսպաներեն նկարագրիր՝ ինչ է կատարվում այս գլխիվայր աշխարհում։"
          />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={addSentence}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <EsBtnLabel es={`+1 frase dicha (${sentences})`} hy={`+1 ասված նախադասություն (${sentences})`} />
          </button>
          <button
            type="button"
            onClick={() => props.onMarkTurnDone()}
            className="px-4 py-2.5 rounded-xl bg-white border border-sky-200 hover:bg-sky-50 text-[#0F2544] font-bold text-sm"
          >
            <EsBtnLabel es="Terminar turno" hy="Ավարտել հերթը" />
          </button>
        </div>
      </div>

      {props.voiceTranscript && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-sm text-[#0F2544]">
          🎙️ {props.voiceTranscript}
        </div>
      )}

      {props.showAnswer && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-2">
          <div className="text-xs font-bold uppercase text-amber-900">
            <EsText es="Ejemplos de descripción divertida:" hy="Զվարճալի նկարագրության օրինակներ՝" />
          </div>
          {scene.samples.map((s, i) => (
            <div key={i} className="bg-white border border-amber-200 rounded-lg px-3 py-2 text-sm font-semibold">
              <EsText es={`${i + 1}. ${s.es}`} hy={`${i + 1}. ${s.hy}`} speakable />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   GAME 28: MISIÓN CONTRARRELOJ (PLAYABLE INTERACTIVE CITY SIMULATOR)
   ============================================================================ */
export function Game28CityMission(props: GameRuntimeProps) {
  const [mission, setMission] = useState(() => pickUnused(CITY_MISSIONS, props.usedPool[28] || []));
  const [stepIdx, setStepIdx] = useState(0);
  const [playerNodeId, setPlayerNodeId] = useState('casa');
  const [wrongMsg, setWrongMsg] = useState(false);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(CITY_MISSIONS, props.usedPool[28] || [], exclude);
    setMission(next);
    setStepIdx(0);
    setPlayerNodeId('casa');
    setWrongMsg(false);
    props.setShowAnswer(false);
    props.markUsedItem(28, next.id);
  };

  useEffect(() => {
    props.markUsedItem(28, mission.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(mission.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: mission.titleEs,
      titleHy: mission.titleHy,
      lines: mission.steps.map((s, i) => {
        const node = CITY_NODES.find((n) => n.id === s.nodeId);
        return {
          es: `${i + 1}. ${node?.es || s.nodeId}: ${s.taskEs}`,
          hy: `${i + 1}. ${node?.hy || s.nodeId}՝ ${s.taskHy}`,
        };
      }),
    });
  }, [mission, props.onSetTeacherAnswer]);

  const completed = stepIdx >= mission.steps.length;
  const currentStep = mission.steps[stepIdx];

  const visitNode = (nodeId: string) => {
    if (completed) return;
    setPlayerNodeId(nodeId);
    if (currentStep && nodeId === currentStep.nodeId) {
      setWrongMsg(false);
      const nextStep = stepIdx + 1;
      setStepIdx(nextStep);
      if (nextStep >= mission.steps.length) {
        soundEngine.playApplause();
        props.onAwardPoints(3, '¡Misión contrarreloj completada!', 'Առաքելությունը կատարված է։', true);
        props.onMarkTurnDone();
      } else {
        props.onAwardPoints(1, '¡Paso completado!', 'Քայլը կատարված է։', true);
      }
    } else {
      setWrongMsg(true);
      soundEngine.playWrong();
      props.onWrongAttempt(0);
    }
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && currentStep) {
      visitNode(currentStep.nodeId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  const activeNodeObj = CITY_NODES.find((n) => n.id === playerNodeId) || CITY_NODES[0];

  return (
    <div className="space-y-3">
      <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-bold uppercase text-sky-700">
            <EsText es={mission.titleEs} hy={mission.titleHy} inline />
          </div>
          {!completed && currentStep ? (
            <div className="text-base sm:text-lg font-extrabold text-[#0F2544] mt-0.5">
              🎯 <EsText es={`Paso ${stepIdx + 1}: ${currentStep.taskEs}`} hy={`Քայլ ${stepIdx + 1}՝ ${currentStep.taskHy}`} inline speakable />
            </div>
          ) : (
            <div className="text-base font-extrabold text-emerald-700 mt-0.5">
              🏆 <EsText es="¡Misión completada con éxito!" hy="Առաքելությունը հաջողությամբ ավարտվեց։" inline />
            </div>
          )}
        </div>
        <div className="text-xs font-extrabold bg-white border border-sky-200 px-3 py-1.5 rounded-lg text-[#0F2544]">
          {stepIdx} / {mission.steps.length}
        </div>
      </div>

      {/* Interactive City Board */}
      <div className="relative h-64 sm:h-72 rounded-2xl border-2 border-sky-200 bg-gradient-to-b from-sky-100 via-emerald-50 to-sky-50 overflow-hidden select-none">
        {/* City Roads */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
          <line x1="14" y1="22" x2="86" y2="22" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <line x1="16" y1="72" x2="88" y2="72" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <line x1="38" y1="22" x2="42" y2="72" stroke="#CBD5E1" strokeWidth="4.5" />
          <line x1="64" y1="22" x2="66" y2="72" stroke="#CBD5E1" strokeWidth="4.5" />
          <line x1="14" y1="22" x2="16" y2="72" stroke="#CBD5E1" strokeWidth="4" />
          <line x1="86" y1="22" x2="88" y2="72" stroke="#CBD5E1" strokeWidth="4" />
        </svg>

        {/* Moving Player Marker */}
        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-none"
          style={{ left: `${activeNodeObj.x}%`, top: `${Math.max(8, activeNodeObj.y - 16)}%` }}
        >
          <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-base shadow-md border-2 border-white ${
              props.activePlayer === 'razmik' ? 'bg-orange-500' : 'bg-pink-500'
            }`}
          >
            {props.activePlayer === 'razmik' ? '⚽' : '🌸'}
          </span>
        </div>

        {/* City Locations */}
        {CITY_NODES.map((node) => {
          const isTarget = !completed && currentStep?.nodeId === node.id;
          const isHere = playerNodeId === node.id;
          const highlight = props.showAnswer && isTarget;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => visitNode(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-xl border-2 text-center transition-all shadow-sm ${
                highlight
                  ? 'bg-amber-100 border-amber-500 ring-4 ring-amber-300/60 scale-105'
                  : isHere
                  ? 'bg-white border-sky-500 shadow-md'
                  : 'bg-white/95 border-sky-200 hover:border-sky-400 hover:scale-105'
              }`}
            >
              <div className="text-xl leading-none">{node.emoji}</div>
              <div className="text-[11px] font-bold text-[#0F2544] mt-0.5 whitespace-nowrap">
                <EsBtnLabel es={node.es} hy={node.hy} />
              </div>
            </button>
          );
        })}
      </div>

      {wrongMsg && (
        <div className="text-xs font-bold text-rose-600">
          <EsText es="Ese no es el lugar del paso actual. ¡Mira bien la indicación!" hy="Դա ընթացիկ քայլի վայրը չէ։ Ուշադիր կարդա ցուցումը։" />
        </div>
      )}

      {/* Checklist */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {mission.steps.map((st, idx) => {
          const done = idx < stepIdx;
          const current = idx === stepIdx;
          return (
            <div
              key={idx}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-2 ${
                done
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 line-through'
                  : current
                  ? 'bg-sky-50 border-sky-300 text-[#0F2544]'
                  : 'bg-white border-slate-200 text-slate-500'
              }`}
            >
              <span className="font-bold">{done ? '✓' : `${idx + 1}.`}</span>
              <EsText es={st.taskEs} hy={st.taskHy} inline />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 29: EL TELÉFONO MISTERIOSO (INTERACTIVE VIRTUAL SMARTPHONE)
   ============================================================================ */
type PhoneTab = 'mensajes' | 'voz' | 'mapa' | 'fotos' | 'notas' | 'calendario' | 'contactos';

export function Game29MysteriousPhone(props: GameRuntimeProps) {
  const [phoneCase, setPhoneCase] = useState(() => pickUnused(PHONE_CASES, props.usedPool[29] || []));
  const [tab, setTab] = useState<PhoneTab>('mensajes');
  const [picked, setPicked] = useState<number | null>(null);

  const loadNew = (exclude?: string) => {
    const next = pickUnused(PHONE_CASES, props.usedPool[29] || [], exclude);
    setPhoneCase(next);
    setTab('mensajes');
    setPicked(null);
    props.setShowAnswer(false);
    props.markUsedItem(29, next.id);
  };

  useEffect(() => {
    props.markUsedItem(29, phoneCase.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (props.nextSignal > 0 || props.swapSignal > 0) loadNew(phoneCase.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal, props.swapSignal]);

  useEffect(() => {
    props.onSetTeacherAnswer({
      titleEs: 'Solución del teléfono misterioso',
      titleHy: 'Առեղծվածային հեռախոսի լուծում',
      lines: [{ es: phoneCase.solutionEs, hy: phoneCase.solutionHy }],
    });
  }, [phoneCase, props.onSetTeacherAnswer]);

  const chooseOption = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (phoneCase.options[idx].correct) {
      props.onAwardPoints(3, '¡Misión del teléfono resuelta!', 'Հեռախոսի առաքելությունը լուծված է։', true);
      props.onMarkTurnDone();
    } else {
      props.onWrongAttempt(0);
    }
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && picked === null) {
      const okIdx = phoneCase.options.findIndex((o) => o.correct);
      if (okIdx >= 0) chooseOption(okIdx);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  const tabs: Array<{ id: PhoneTab; icon: React.ReactNode; es: string; hy: string }> = [
    { id: 'mensajes', icon: <MessageCircle className="w-3.5 h-3.5" />, es: 'Mensajes', hy: 'Նամակներ' },
    { id: 'voz', icon: <Mic className="w-3.5 h-3.5" />, es: 'Voz', hy: 'Ձայնային' },
    { id: 'mapa', icon: <MapPin className="w-3.5 h-3.5" />, es: 'Mapa', hy: 'Քարտեզ' },
    { id: 'fotos', icon: <Camera className="w-3.5 h-3.5" />, es: 'Fotos', hy: 'Նկարներ' },
    { id: 'notas', icon: <StickyNote className="w-3.5 h-3.5" />, es: 'Notas', hy: 'Գրառումներ' },
    { id: 'calendario', icon: <Calendar className="w-3.5 h-3.5" />, es: 'Agenda', hy: 'Օրացույց' },
    { id: 'contactos', icon: <Users className="w-3.5 h-3.5" />, es: 'Contactos', hy: 'Կոնտակտներ' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Virtual Smartphone Frame */}
      <div className="lg:col-span-6 bg-[#0F2544] rounded-[26px] p-2.5 shadow-lg border-4 border-slate-800">
        <div className="bg-slate-50 rounded-[18px] overflow-hidden flex flex-col min-h-[290px]">
          {/* Phone status bar */}
          <div className="bg-[#0F2544] text-white px-4 py-1.5 flex items-center justify-between text-[11px] font-bold">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> 5G · 98%
            </span>
          </div>

          {/* App tabs */}
          <div className="flex overflow-x-auto gap-1 p-1.5 bg-white border-b border-sky-100">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setTab(t.id);
                }}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 shrink-0 transition-colors ${
                  tab === t.id ? 'bg-sky-600 text-white' : 'bg-sky-50 text-[#0F2544] hover:bg-sky-100'
                }`}
              >
                {t.icon}
                <EsBtnLabel es={t.es} hy={t.hy} />
              </button>
            ))}
          </div>

          {/* Screen Body */}
          <div className="p-4 flex-1 flex flex-col justify-center">
            {tab === 'mensajes' && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span className="text-xl">{phoneCase.senderEmoji}</span>
                  <span>{phoneCase.senderName}</span>
                </div>
                <div className="bg-sky-600 text-white rounded-2xl rounded-tl-sm p-3.5 text-sm font-medium shadow-sm">
                  <EsText es={phoneCase.messageEs} hy={phoneCase.messageHy} hyClassName="!text-sky-100" speakable />
                </div>
              </div>
            )}

            {tab === 'voz' && (
              <div className="bg-white border border-sky-200 rounded-xl p-4 space-y-3 text-center">
                <button
                  type="button"
                  onClick={() => speakSpanish(phoneCase.voiceNoteEs)}
                  className="mx-auto px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm flex items-center gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  <EsBtnLabel es="Escuchar nota de voz" hy="Լսել ձայնային հաղորդագրությունը" />
                </button>
                <div className="text-sm font-semibold text-[#0F2544]">
                  <EsText es={phoneCase.voiceNoteEs} hy={phoneCase.voiceNoteHy} />
                </div>
              </div>
            )}

            {tab === 'mapa' && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center space-y-2">
                <div className="text-3xl">📍🗺️</div>
                <div className="text-sm font-extrabold text-[#0F2544]">
                  <EsText es={phoneCase.mapClueEs} hy={phoneCase.mapClueHy} speakable />
                </div>
              </div>
            )}

            {tab === 'fotos' && (
              <div className="bg-white border border-sky-200 rounded-xl p-4 text-center space-y-2">
                <div className="text-5xl py-2 bg-sky-50 rounded-xl">{phoneCase.photoEmoji}</div>
                <div className="text-sm font-semibold text-[#0F2544]">
                  <EsText es={phoneCase.photoCaptionEs} hy={phoneCase.photoCaptionHy} speakable />
                </div>
              </div>
            )}

            {tab === 'notas' && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1">
                <div className="text-xs font-bold uppercase text-amber-800">
                  <EsText es="Nota guardada" hy="Պահպանված գրառում" />
                </div>
                <div className="text-sm font-semibold text-[#0F2544]">
                  <EsText es={phoneCase.noteEs} hy={phoneCase.noteHy} speakable />
                </div>
              </div>
            )}

            {tab === 'calendario' && (
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 space-y-1">
                <div className="text-xs font-bold uppercase text-indigo-800">
                  <EsText es="Evento de hoy" hy="Այսօրվա իրադարձությունը" />
                </div>
                <div className="text-sm font-bold text-[#0F2544]">
                  <EsText es={phoneCase.calendarEs} hy={phoneCase.calendarHy} speakable />
                </div>
              </div>
            )}

            {tab === 'contactos' && (
              <div className="bg-white border border-sky-200 rounded-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-2xl">
                  {phoneCase.senderEmoji}
                </div>
                <div>
                  <div className="font-bold text-[#0F2544]">{phoneCase.senderName}</div>
                  <div className="text-xs text-slate-500">
                    <EsText es="Contacto verificado · En línea" hy="Հաստատված կոնտակտ · Առցանց" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mission Question & Answers */}
      <div className="lg:col-span-6 space-y-3">
        <div className="bg-sky-50 border border-sky-200 rounded-xl p-4">
          <div className="text-xs font-bold uppercase text-sky-700 mb-1">
            <EsText es="Pregunta de la misión" hy="Առաքելության հարցը" />
          </div>
          <div className="text-base sm:text-lg font-extrabold text-[#0F2544]">
            <EsText es={phoneCase.questionEs} hy={phoneCase.questionHy} speakable />
          </div>
        </div>

        <div className="space-y-2">
          {phoneCase.options.map((opt, idx) => {
            const chosen = picked === idx;
            const revealCorrect = (picked !== null || props.showAnswer) && opt.correct;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => chooseOption(idx)}
                className={`w-full p-3.5 rounded-xl border-2 text-left text-sm font-bold transition-all ${
                  revealCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : chosen
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-sky-200 bg-white hover:border-sky-400 text-[#0F2544]'
                }`}
              >
                <EsText es={opt.es} hy={opt.hy} />
              </button>
            );
          })}
        </div>

        {props.showAnswer && (
          <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs font-semibold text-[#0F2544]">
            <EsText es={phoneCase.solutionEs} hy={phoneCase.solutionHy} speakable />
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 30: LA GRAN BATALLA FINAL (7 CONSECUTIVE MINI-CHALLENGES · DOUBLE PTS)
   ============================================================================ */
export function Game30FinalBattle(props: GameRuntimeProps) {
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 20));
  const [stage, setStage] = useState(0); // 0..6, 7 = finished
  const [memHidden, setMemHidden] = useState(false);

  const stages = useMemo(() => {
    const r1 = WHO_AM_I_RIDDLES[seed % WHO_AM_I_RIDDLES.length];
    const sWord = STROOP_COLORS[seed % STROOP_COLORS.length];
    const sInk = STROOP_COLORS[(seed + 3) % STROOP_COLORS.length];
    const mSeq = MEMORY_SEQUENCES[seed % MEMORY_SEQUENCES.length];
    const intr = INTRUDER_SETS[seed % INTRUDER_SETS.length];
    const emo = EMOJI_COMBOS[(seed * 3) % EMOJI_COMBOS.length];
    const wif = WHAT_IF_SCENARIOS[seed % WHAT_IF_SCENARIOS.length];
    const wSeg = WHEEL_SEGMENTS[seed % WHEEL_SEGMENTS.length];
    const wPrompt = wSeg.prompts[seed % wSeg.prompts.length];
    return { r1, sWord, sInk, mSeq, intr, emo, wif, wPrompt };
  }, [seed]);

  useEffect(() => {
    if (props.swapSignal > 0) {
      setSeed((s) => s + 1);
      setStage(0);
      setMemHidden(false);
    }
  }, [props.swapSignal]);

  useEffect(() => {
    if (props.nextSignal > 0 && stage < 7) {
      setStage((s) => Math.min(7, s + 1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.nextSignal]);

  useEffect(() => {
    const labels: Array<{ es: string; hy: string }> = [
      { es: `1. Adivinanza: ${stages.r1.answerEs}`, hy: `1. Հանելուկ՝ ${stages.r1.answerHy}` },
      { es: `2. Color real: ${stages.sInk.es}`, hy: `2. Իրական գույն՝ ${stages.sInk.hy}` },
      { es: `3. Memoria: ${stages.mSeq.items.slice(0, 4).map((x) => x.es).join(', ')}`, hy: `3. Հիշողություն՝ ${stages.mSeq.items.slice(0, 4).map((x) => x.hy).join(', ')}` },
      { es: `4. Intruso: ${stages.intr.items.find((x) => x.isIntruder)?.es}`, hy: `4. Ավելորդը՝ ${stages.intr.items.find((x) => x.isIntruder)?.hy}` },
      { es: `5. Emojis: ${stages.emo.es}`, hy: `5. Էմոջի՝ ${stages.emo.hy}` },
      { es: `6. Conversación: ${stages.wif.examples[0].es}`, hy: `6. Զրույց՝ ${stages.wif.examples[0].hy}` },
      { es: `7. Reto sorpresa: ${stages.wPrompt.exampleEs}`, hy: `7. Անակնկալ՝ ${stages.wPrompt.exampleHy}` },
    ];
    props.onSetTeacherAnswer({
      titleEs: 'La gran batalla final (7 retos · Puntos dobles)',
      titleHy: 'Մեծ եզրափակիչ մարտ (7 փորձություն · Կրկնակի միավոր)',
      lines: labels,
    });
  }, [stages, props.onSetTeacherAnswer]);

  const advanceStage = (ok: boolean) => {
    if (ok) {
      props.onAwardPoints(1, `Reto final ${stage + 1}/7 superado (×2)`, `Եզրափակիչ փորձություն ${stage + 1}/7 (×2)`, true);
    } else {
      props.onWrongAttempt(0);
    }
    const next = stage + 1;
    setStage(next);
    props.setShowAnswer(false);
    if (next >= 7) {
      soundEngine.playFinalFanfare();
      props.onMarkTurnDone();
    }
  };

  useEffect(() => {
    if (props.acceptSignal > 0 && stage < 7) {
      advanceStage(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.acceptSignal]);

  const stageNames = [
    ['Adivinanza', 'Հանելուկ'],
    ['Atención', 'Ուշադրություն'],
    ['Memoria', 'Հիշողություն'],
    ['Lógica', 'Տրամաբանություն'],
    ['Emojis', 'Էմոջիներ'],
    ['Conversación', 'Զրույց'],
    ['Sorpresa', 'Անակնկալ'],
  ];

  return (
    <div className="space-y-4">
      {/* Golden Double Points Banner + 7-stage stepper */}
      <div className="bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-100 border-2 border-amber-300 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-extrabold text-amber-900 flex items-center gap-2">
          <span>👑</span>
          <EsText es="¡GRAN BATALLA FINAL · PUNTOS DOBLES ×2!" hy="ՄԵԾ ԵԶՐԱՓԱԿԻՉ ՄԱՐՏ · ԿՐԿՆԱԿԻ ՄԻԱՎՈՐ ×2" inline />
        </div>
        <div className="flex gap-1">
          {stageNames.map(([es], idx) => (
            <div
              key={es}
              className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center border ${
                idx < stage
                  ? 'bg-emerald-500 text-white border-emerald-600'
                  : idx === stage
                  ? 'bg-amber-500 text-white border-amber-600 scale-110'
                  : 'bg-white text-slate-400 border-slate-200'
              }`}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      {stage >= 7 ? (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-6 text-center space-y-3">
          <div className="text-5xl">🏆👑🎉</div>
          <div className="text-2xl font-extrabold text-emerald-900">
            <EsText es="¡Siete de siete completados!" hy="Յոթից յոթը կատարված է։" />
          </div>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setStage(0);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm"
          >
            <EsBtnLabel es="Nueva serie de 7 retos" hy="7 փորձության նոր շարք" />
          </button>
        </div>
      ) : (
        <div className="bg-white border-2 border-sky-200 rounded-2xl p-5 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
            <EsText
              es={`Reto ${stage + 1} de 7 · ${stageNames[stage][0]}`}
              hy={`Փորձություն ${stage + 1}/7 · ${stageNames[stage][1]}`}
            />
          </div>

          {/* Stage 0: Riddle */}
          {stage === 0 && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                {stages.r1.clues.slice(0, 3).map((c, i) => (
                  <div key={i} className="bg-sky-50 px-3 py-2 rounded-lg text-sm font-semibold">
                    <EsText es={`• ${c.es}`} hy={`• ${c.hy}`} speakable />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {stages.r1.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => advanceStage(opt.es === stages.r1.answerEs)}
                    className={`p-3 rounded-xl border-2 font-bold text-sm ${
                      props.showAnswer && opt.es === stages.r1.answerEs
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-sky-200 hover:bg-sky-50'
                    }`}
                  >
                    <EsBtnLabel es={opt.es} hy={opt.hy} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stage 1: Stroop Attention */}
          {stage === 1 && (
            <div className="space-y-4 text-center">
              <div className="text-sm font-bold text-slate-600">
                <EsText es="¿De qué color están escritas las letras?" hy="Ի՞նչ գույնով են գրված տառերը։" />
              </div>
              <div className="text-5xl font-black" style={{ color: stages.sInk.hex }}>
                {stages.sWord.es}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {STROOP_COLORS.slice(0, 4)
                  .concat(STROOP_COLORS.slice(0, 4).some((c) => c.key === stages.sInk.key) ? [] : [stages.sInk])
                  .map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => advanceStage(c.key === stages.sInk.key)}
                      className={`p-2.5 rounded-xl border-2 font-bold text-xs flex items-center justify-center gap-1.5 ${
                        props.showAnswer && c.key === stages.sInk.key ? 'border-amber-500 bg-amber-50' : 'border-sky-200 hover:bg-sky-50'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: c.hex }} />
                      <EsBtnLabel es={c.es} hy={c.hy} />
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Stage 2: Visual Memory */}
          {stage === 2 && (
            <div className="space-y-4 text-center">
              <div className="text-sm font-bold text-slate-600">
                <EsText
                  es={memHidden ? 'Nombra en orden los 4 objetos de memoria.' : 'Memoriza estos 4 objetos y pulsa Ocultar.'}
                  hy={memHidden ? 'Հերթականությամբ անվանիր 4 առարկաները հիշողությամբ։' : 'Հիշիր այս 4 առարկաները և սեղմիր Թաքցնել։'}
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {stages.mSeq.items.slice(0, 4).map((it, i) => (
                  <div key={i} className="p-3 rounded-xl border border-sky-200 bg-sky-50/70">
                    <div className="text-3xl">{memHidden && !props.showAnswer ? '❓' : it.emoji}</div>
                    <div className="text-xs font-bold mt-1">
                      {memHidden && !props.showAnswer ? `#${i + 1}` : <EsText es={it.es} hy={it.hy} inline />}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setMemHidden((h) => !h)}
                  className="px-4 py-2 rounded-xl bg-sky-100 text-sky-900 font-bold text-xs"
                >
                  <EsBtnLabel es={memHidden ? 'Mostrar' : 'Ocultar'} hy={memHidden ? 'Ցույց տալ' : 'Թաքցնել'} />
                </button>
                <button
                  type="button"
                  onClick={() => advanceStage(true)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                >
                  <EsBtnLabel es="¡Recordado! Siguiente" hy="Հիշեցի, հաջորդը" />
                </button>
              </div>
            </div>
          )}

          {/* Stage 3: Logic Intruder */}
          {stage === 3 && (
            <div className="space-y-3">
              <div className="text-sm font-bold text-slate-600">
                <EsText es="Encuentra al intruso de este grupo:" hy="Գտիր այս խմբի ավելորդ տարրը՝" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {stages.intr.items.map((it, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => advanceStage(Boolean(it.isIntruder))}
                    className={`p-3 rounded-xl border-2 text-center ${
                      props.showAnswer && it.isIntruder ? 'border-amber-500 bg-amber-50' : 'border-sky-200 hover:bg-sky-50'
                    }`}
                  >
                    <div className="text-3xl">{it.emoji}</div>
                    <div className="text-xs font-bold mt-1">
                      <EsBtnLabel es={it.es} hy={it.hy} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stage 4: Emojis */}
          {stage === 4 && (
            <div className="text-center space-y-4">
              <div className="text-5xl tracking-widest py-2">{stages.emo.emojis}</div>
              <div className="text-sm font-semibold text-slate-600">
                <EsText es="Di una frase en español que explique estos emojis." hy="Ասա իսպաներեն նախադասություն այս էմոջիների մասին։" />
              </div>
              {props.showAnswer && (
                <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-sm font-bold">
                  <EsText es={stages.emo.es} hy={stages.emo.hy} speakable />
                </div>
              )}
              <button
                type="button"
                onClick={() => advanceStage(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
              >
                <EsBtnLabel es="Frase correcta → Siguiente" hy="Ճիշտ նախադասություն → Հաջորդը" />
              </button>
            </div>
          )}

          {/* Stage 5: Conversation */}
          {stage === 5 && (
            <div className="text-center space-y-4">
              <div className="text-4xl">{stages.wif.emoji}</div>
              <div className="text-xl font-extrabold text-[#0F2544]">
                <EsText es={stages.wif.promptEs} hy={stages.wif.promptHy} speakable />
              </div>
              {props.showAnswer && (
                <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-sm font-semibold">
                  <EsText es={stages.wif.examples[0].es} hy={stages.wif.examples[0].hy} speakable />
                </div>
              )}
              <button
                type="button"
                onClick={() => advanceStage(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
              >
                <EsBtnLabel es="Aceptar respuesta → Reto final" hy="Ընդունել → Վերջին փորձություն" />
              </button>
            </div>
          )}

          {/* Stage 6: Surprise Wheel Challenge */}
          {stage === 6 && (
            <div className="text-center space-y-4">
              <div className="text-4xl">⚡🎤</div>
              <div className="text-xl font-extrabold text-[#0F2544]">
                <EsText es={stages.wPrompt.es} hy={stages.wPrompt.hy} speakable />
              </div>
              {props.showAnswer && (
                <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-sm font-semibold">
                  <EsText es={stages.wPrompt.exampleEs} hy={stages.wPrompt.exampleHy} speakable />
                </div>
              )}
              <button
                type="button"
                onClick={() => advanceStage(true)}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm shadow-sm"
              >
                <EsBtnLabel es="👑 ¡Completar la gran batalla!" hy="👑 Ավարտել մեծ մարտը" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   UNIFIED DISPATCHER FOR ALL 30 GAMES
   ============================================================================ */
export function ActiveGameRenderer(props: GameRuntimeProps) {
  switch (props.gameId) {
    case 1: return <Game1EagleEye {...props} />;
    case 2: return <Game2Taboo {...props} />;
    case 3: return <Game3WhoAmI {...props} />;
    case 4: return <Game4Emojis {...props} />;
    case 5: return <Game5Missing {...props} />;
    case 6: return <Game6LieDetector {...props} />;
    case 7: return <Game7MysteryBox {...props} />;
    case 8: return <Game8Intruder {...props} />;
    case 9: return <Game9SoundQuiz {...props} />;
    case 10: return <Game10DescribeImage {...props} />;
    case 11: return <Game11SpotDiff {...props} />;
    case 12: return <Game12Wheel {...props} />;
    case 13: return <Game13WordChain {...props} />;
    case 14: return <Game14Island {...props} />;
    case 15: return <Game15Movies {...props} />;
    case 16: return <Game16SecretMap {...props} />;
    case 17: return <Game17TvPresenter {...props} />;
    case 18: return <Game18VisualMemory {...props} />;
    case 19: return <Game19WouldYouRather {...props} />;
    case 20: return <Game20Detective {...props} />;
    case 21: return <Game21Supermarket {...props} />;
    case 22: return <Game22StoryBuilder {...props} />;
    case 23: return <Game23WordBomb {...props} />;
    case 24: return <Game24WhatIf {...props} />;
    case 25: return <Game25StroopColors {...props} />;
    case 26: return <Game26EscapeRoom {...props} />;
    case 27: return <Game27UpsideDown {...props} />;
    case 28: return <Game28CityMission {...props} />;
    case 29: return <Game29MysteriousPhone {...props} />;
    case 30: return <Game30FinalBattle {...props} />;
    default: return <Game11SpotDiff {...props} />;
  }
}
