import { BreakingNews } from "../types";
import { Flame } from "lucide-react";
import { translations } from "../utils/translations";

interface BreakingNewsTickerProps {
  breakingNewsList: BreakingNews[];
  onNavigate: (page: string, params?: Record<string, any>) => void;
  lang: "hi" | "en";
}

export default function BreakingNewsTicker({ breakingNewsList, onNavigate, lang }: BreakingNewsTickerProps) {
  if (!breakingNewsList || breakingNewsList.length === 0) return null;

  const t = translations[lang];

  // Duplicate items to ensure continuous fluid animation under absolute width
  const scrollItems = [...breakingNewsList, ...breakingNewsList, ...breakingNewsList];

  return (
    <div className="bg-red-600 dark:bg-red-700 text-white flex items-center border-b border-red-700 select-none overflow-hidden h-11 shadow-sm font-sans transition-colors">
      <div className="relative z-10 bg-brand-black-rich dark:bg-zinc-950 px-4 h-full flex items-center gap-2 font-bold tracking-wider text-xs md:text-sm uppercase text-white shadow-[6px_0_12px_rgba(0,0,0,0.3)] shrink-0 select-none">
        <Flame className="w-4 h-4 text-yellow-400 animate-pulse" />
        <span className="whitespace-nowrap">{t.breakingNewsLabel}</span>
      </div>

      <div className="flex-1 overflow-hidden relative cursor-pointer group" id="ticker_scroller_container">
        <div className="animate-marquee hover:[animation-play-state:paused] flex gap-20 py-2.5 items-center">
          {scrollItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex items-center gap-3 text-[14px] md:text-base font-semibold tracking-wide hover:text-yellow-300 transition shrink-0 whitespace-nowrap"
              onClick={() => onNavigate("home", { search: item.text })}
            >
              <span className="inline-block w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping shrink-0" />
              <span>
                {/* Translate basic breaking ticker texts in English if available, else fallback */}
                {lang === "en" && item.text.includes("सोहराई") ? "Global Recognition for Sohrai Art" : item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
