import React, { createContext, useContext, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakSpanish } from './audio';

interface ArmenianContextValue {
  showAllHy: boolean;
  setShowAllHy: React.Dispatch<React.SetStateAction<boolean>>;
  toggleAllHy: () => void;
}

const ArmenianContext = createContext<ArmenianContextValue>({
  showAllHy: false,
  setShowAllHy: () => {},
  toggleAllHy: () => {},
});

export function ArmenianProvider({ children }: { children: React.ReactNode }) {
  const [showAllHy, setShowAllHy] = useState(false);
  const toggleAllHy = () => setShowAllHy((prev) => !prev);
  return (
    <ArmenianContext.Provider value={{ showAllHy, setShowAllHy, toggleAllHy }}>
      {children}
    </ArmenianContext.Provider>
  );
}

export function useArmenian() {
  return useContext(ArmenianContext);
}

// Comprehensive Spanish -> Armenian quick dictionary for any standalone UI labels or dynamic words
export const ES_HY_DICT: Record<string, string> = {
  '¡duelo de campeones!': 'Չեմպիոնների մենամարտ',
  'equipo naranja': 'Նարնջագույն թիմ',
  'equipo rosa': 'Վարդագույն թիմ',
  'puntos': 'Միավորներ',
  'victorias': 'Հաղթանակներ',
  'ronda': 'Փուլ',
  'empezar': 'Սկսել',
  'pausar': 'Դադար',
  'continuar': 'Շարունակել',
  'detener': 'Կանգնեցնել',
  'reiniciar': 'Վերսկսել',
  'ver respuesta': 'Դիտել պատասխանը',
  'ocultar respuesta': 'Թաքցնել պատասխանը',
  'ver pista': 'Դիտել հուշումը',
  'respuesta correcta': 'Ճիշտ պատասխան',
  'respuesta incorrecta': 'Սխալ պատասխան',
  'aceptar respuesta': 'Ընդունել պատասխանը',
  'siguiente pregunta': 'Հաջորդ հարցը',
  'siguiente reto': 'Հաջորդ փորձությունը',
  'siguiente juego': 'Հաջորդ խաղը',
  'cambiar jugador': 'Փոխել խաղացողին',
  'añadir punto': 'Ավելացնել միավոր',
  'quitar punto': 'Հանել միավոր',
  'cambiar tiempo': 'Փոխել ժամանակը',
  'reiniciar ronda': 'Վերսկսել փուլը',
  'reiniciar torneo': 'Վերսկսել մրցաշարը',
  'modo profesor': 'Ուսուցչի ռեժիմ',
  'elegir juego': 'Ընտրել խաղ',
  'buscar juego...': 'Փնտրել խաղ...',
  'pantalla completa': 'Ամբողջ էկրան',
  'salir de pantalla completa': 'Դուրս գալ լրիվ էկրանից',
  'resultados finales': 'Վերջնական արդյունքներ',
  'cerrar': 'Փակել',
  'cancelar': 'Չեղարկել',
  'confirmar': 'Հաստատել',
  '¡tiempo terminado!': 'Ժամանակն ավարտվեց։',
  'turno actual': 'Ընթացիկ հերթը',
  'bonos especiales': 'Հատուկ բոնուսներ',
  'micrófono': 'Միկրոֆոն',
  'escuchar': 'Լսել',
  'música': 'Երաժշտություն',
  'sonido': 'Ձայն',
  'silencio': 'Անձայն',
  'progreso': 'Առաջընթաց',
  'todos los juegos': 'Բոլոր խաղերը',
  'finalizar ronda': 'Ավարտել փուլը',
  'nuevo torneo': 'Նոր մրցաշար',
  '¡desempate!': 'Լրացուցիչ փուլ (Հավասար հաշիվ)',
  'rojo': 'Կարմիր',
  'azul': 'Կապույտ',
  'verde': 'Կանաչ',
  'amarillo': 'Դեղին',
  'naranja': 'Նարնջագույն',
  'rosa': 'Վարդագույն',
  'morado': 'Մանուշակագույն',
  'negro': 'Սև',
  'blanco': 'Սպիտակ',
  'fácil': 'Հեշտ',
  'media': 'Միջին',
  'difícil': 'Դժվար',
  'arriba': 'Վերև',
  'abajo': 'Ներքև',
  'izquierda': 'Ձախ',
  'derecha': 'Աջ',
};

export function lookupArmenian(es: string, explicitHy?: string): string {
  if (explicitHy) return explicitHy;
  const key = es.trim().toLowerCase();
  if (ES_HY_DICT[key]) return ES_HY_DICT[key];
  return es;
}

interface EsTextProps {
  es: string;
  hy?: string;
  className?: string;
  hyClassName?: string;
  inline?: boolean;
  speakable?: boolean;
  stopPropagation?: boolean;
}

/**
 * Clickable Spanish text that reveals/hides its Armenian translation on tap
 * without ever stopping timers or disrupting gameplay.
 */
export function EsText({
  es,
  hy,
  className = '',
  hyClassName = '',
  inline = false,
  speakable = false,
  stopPropagation = false,
}: EsTextProps) {
  const { showAllHy } = useArmenian();
  const [open, setOpen] = useState(false);
  const translation = lookupArmenian(es, hy);
  const visible = showAllHy || open;

  const handleToggle = (e: React.MouseEvent) => {
    if (stopPropagation) e.stopPropagation();
    setOpen((prev) => !prev);
  };

  if (inline) {
    return (
      <span className={`inline-flex flex-wrap items-baseline gap-x-1.5 ${className}`}>
        <span
          role="button"
          tabIndex={0}
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpen((prev) => !prev);
            }
          }}
          title="Haz clic para ver la traducción al armenio"
          className="cursor-pointer decoration-sky-400/50 hover:underline underline-offset-4 transition-colors"
        >
          {es}
        </span>
        {speakable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              speakSpanish(es);
            }}
            aria-label="Escuchar en español"
            className="inline-flex items-center justify-center w-6 h-6 rounded-md text-sky-600 hover:bg-sky-100 transition-colors align-middle shrink-0"
          >
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        )}
        {visible && translation && (
          <span
            className={`text-[0.82em] font-medium text-sky-700 bg-sky-50/90 px-1.5 py-0.5 rounded-md border border-sky-200/70 animate-pop-in ${hyClassName}`}
          >
            {translation}
          </span>
        )}
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span className="inline-flex items-center gap-1.5 flex-wrap">
        <span
          role="button"
          tabIndex={0}
          onClick={handleToggle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setOpen((prev) => !prev);
            }
          }}
          title="Haz clic para ver la traducción al armenio"
          className="cursor-pointer decoration-sky-400/60 hover:underline underline-offset-4 transition-colors"
        >
          {es}
        </span>
        {speakable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              speakSpanish(es);
            }}
            aria-label="Escuchar en español"
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-sky-600 hover:bg-sky-100 transition-colors shrink-0"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        )}
      </span>
      {visible && translation && (
        <span
          className={`mt-0.5 text-[0.86em] leading-snug font-medium text-sky-800/90 animate-pop-in ${hyClassName}`}
        >
          {translation}
        </span>
      )}
    </span>
  );
}

/**
 * Helper for button labels: clicking the button performs its action,
 * right-click OR clicking when Armenian mode is toggled shows Armenian right below/inline,
 * plus an optional subtle tap-to-translate icon when desired.
 */
export function EsBtnLabel({
  es,
  hy,
  className = '',
  hyClassName = '',
}: {
  es: string;
  hy?: string;
  className?: string;
  hyClassName?: string;
}) {
  const { showAllHy } = useArmenian();
  const [localOpen, setLocalOpen] = useState(false);
  const translation = lookupArmenian(es, hy);
  const visible = showAllHy || localOpen;

  return (
    <span
      className={`inline-flex flex-col items-center leading-tight ${className}`}
      onContextMenu={(e) => {
        e.preventDefault();
        setLocalOpen((p) => !p);
      }}
    >
      <span className="whitespace-nowrap">{es}</span>
      {visible && translation && (
        <span className={`text-xs font-medium opacity-90 whitespace-nowrap ${hyClassName}`}>
          {translation}
        </span>
      )}
    </span>
  );
}
