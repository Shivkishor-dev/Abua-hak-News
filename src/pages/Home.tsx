import { NewsArticle, Advertisement } from "../types";
import { Eye, Clock, ArrowRight, X, Search, Radio, Trophy, Newspaper } from "lucide-react";
import { translations, translateArticle, getTranslatedCategory } from "../utils/translations";

interface HomeProps {
  articles: NewsArticle[];
  ads: Advertisement[];
  isLoading: boolean;
  activeCategory: string | null;
  activeSearch: string | null;
  isLiveUpdatesActive?: boolean;
  onNavigate: (page: string, params?: Record<string, any>) => void;
  onClearFilters: () => void;
  lang: "hi" | "en";
}

export default function Home({
  articles,
  ads,
  isLoading,
  activeCategory,
  activeSearch,
  isLiveUpdatesActive,
  onNavigate,
  onClearFilters,
  lang,
}: HomeProps) {
  const t = translations[lang];

  // Extract advertisements positions
  const topAd = ads.find((a) => a.position === "top_banner");
  const inlineAd = ads.find((a) => a.position === "inline");

  // Determine top featured article
  const featuredArticle = articles.find((art) => art.isBreaking) || articles[0];
  const restArticles = articles.filter((art) => art.id !== (featuredArticle?.id || ""));

  const formatHindiDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="space-y-6" id="home_view_wrapper">
      {/* 1. Global Premium Top Banner Advert Space */}
      {topAd && (
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-3 shadow-xs text-center transition relative overflow-hidden select-none">
          <span className="absolute top-1 right-1 text-[8px] font-extrabold uppercase bg-gray-100 dark:bg-zinc-800 text-gray-400 px-1 py-0.5 rounded leading-none">
            ADVERTISEMENT
          </span>
          <a
            href={topAd.targetUrl}
            className="block text-xs font-semibold hover:text-red-600 transition"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="bg-red-50 text-red-600 text-[10px] font-extrabold px-2 py-0.5 rounded dark:bg-zinc-800">
                {lang === "hi" ? "विशेष अभियान" : "Special Feature"}
              </span>
              <img
                src={topAd.imageUrl}
                alt={topAd.title}
                className="h-10 w-44 object-cover rounded hidden sm:block grayscale group-hover:grayscale-0 transition"
                referrerPolicy="no-referrer"
              />
              <span className="text-gray-700 dark:text-zinc-300 font-bold hover:underline">
                {topAd.title}
              </span>
            </div>
          </a>
        </div>
      )}

      {/* 2. Filter Status Message (Active Categories / Searches) */}
      {(activeCategory || activeSearch || isLiveUpdatesActive) && (
        <div className="bg-white dark:bg-zinc-900 border border-red-100 dark:border-zinc-800 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-xs font-sans">
          <div className="flex items-center gap-2">
            <span className="p-2 bg-red-50 dark:bg-zinc-800 text-red-600 rounded-lg">
              {activeCategory ? <Newspaper className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </span>
            <div>
              <p className="text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest leading-none">
                {t.filterActive}
              </p>
              <h2 className="text-lg font-extrabold text-gray-800 dark:text-zinc-200 mt-1">
                {activeCategory && `${t.filterCategory}: ${getTranslatedCategory(activeCategory, lang)}`}
                {activeSearch && `${t.filterSearch}: "${activeSearch}"`}
                {isLiveUpdatesActive && t.filterLive}
              </h2>
            </div>
          </div>
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
            id="clear_filter_btn"
          >
            <X className="w-3.5 h-3.5" />
            {t.clearFilter}
          </button>
        </div>
      )}

      {/* 3. Main Loading Skeleton Loader */}
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-200 dark:bg-zinc-800 animate-pulse rounded-xl h-[380px]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="bg-gray-100 dark:bg-zinc-850 rounded-xl h-[280px] p-4 flex flex-col gap-3">
                  <div className="bg-gray-200 dark:bg-zinc-700 h-40 rounded-lg animate-pulse" />
                  <div className="bg-gray-200 dark:bg-zinc-700 h-6 w-3/4 rounded animate-pulse" />
                  <div className="bg-gray-200 dark:bg-zinc-700 h-4 w-1/2 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : articles.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-12 text-center space-y-4 shadow-xs font-sans">
          <p className="text-gray-400 dark:text-zinc-500 text-sm">{t.noArticles}</p>
          <button
            onClick={onClearFilters}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition cursor-pointer"
          >
            {t.backToHome}
          </button>
        </div>
      ) : (
        <div className="space-y-7">
          {/* 4. Large Video/TV styled Featured Article Hero Segment */}
          {!activeCategory && !activeSearch && !isLiveUpdatesActive && featuredArticle && (() => {
            const translatedFeatured = translateArticle(featuredArticle, lang);
            return (
              <div
                onClick={() => onNavigate("article", { slug: featuredArticle.slug })}
                className="group cursor-pointer bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-850/50 overflow-hidden shadow-sm hover:shadow-md transition-all relative font-sans"
                id={`featured_hero_${featuredArticle.id}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-5 md:h-[430px] items-stretch">
                  {/* News anchor full banner */}
                  <div className="lg:col-span-3 relative h-[250px] sm:h-[320px] lg:h-full overflow-hidden">
                    <img
                      src={featuredArticle.image}
                      alt={translatedFeatured.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                      loading="eager"
                      referrerPolicy="no-referrer"
                    />
                    {/* Decorative badge overlays */}
                    <div className="absolute top-4 left-4 flex gap-1.5 z-10 select-none">
                      <span className="bg-red-600 text-white font-extrabold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded shadow flex items-center gap-1 z-20">
                        <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
                        {t.featuredVisualNews}
                      </span>
                      {featuredArticle.isBreaking && (
                        <span className="bg-brand-black-rich text-yellow-400 font-extrabold text-[10px] uppercase tracking-wider px-2 py-1 rounded shadow">
                          {t.breakingLabel}
                        </span>
                      )}
                    </div>

                    {/* Aesthetic vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent lg:hidden" />
                  </div>

                  {/* Styled content box */}
                  <div className="lg:col-span-2 p-6 sm:p-8 flex flex-col justify-between bg-zinc-950 text-white relative">
                    {/* Abstract linear brand pattern */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="space-y-4">
                      <span className="inline-block px-2.5 py-1 bg-red-600/30 text-red-500 rounded text-xs font-bold uppercase tracking-wider">
                        {translatedFeatured.category}
                      </span>

                      <h1 className="text-xl sm:text-2xl lg:text-[23px] font-extrabold leading-tight text-white group-hover:text-yellow-400 transition-colors">
                        {translatedFeatured.title}
                      </h1>

                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed line-clamp-3">
                        {translatedFeatured.summary}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-zinc-800 flex justify-between items-center text-xs text-gray-500">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-gray-300">{translatedFeatured.author}</span>
                        <span>{formatHindiDate(featuredArticle.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 text-[11px]">
                        <Eye className="w-3.5 h-3.5" />
                        <span>{featuredArticle.views} {lang === "hi" ? "देखा गया" : "views"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* 5. Regular Feed Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-gray-900 dark:text-white flex items-center gap-1.5 border-b border-gray-100 dark:border-zinc-800 pb-3 uppercase">
              <span className="w-2.5 h-5 bg-red-600 rounded-sm inline-block" />
              {activeCategory || activeSearch || isLiveUpdatesActive ? t.relatedNews : t.latestNewsBulletin}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5.5">
              {(activeCategory || activeSearch || isLiveUpdatesActive ? articles : restArticles).map((article) => {
                const translated = translateArticle(article, lang);
                return (
                  <div
                    key={article.id}
                    onClick={() => onNavigate("article", { slug: article.slug })}
                    className="group cursor-pointer bg-white dark:bg-zinc-900 border border-gray-150/40 dark:border-zinc-855/50 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-[360px] font-sans"
                    id={`article_card_${article.id}`}
                  >
                    <div className="relative h-44 overflow-hidden shrink-0">
                      <img
                        src={article.image}
                        alt={translated.title}
                        className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 flex gap-1 z-10 select-none">
                        <span className="bg-[#0b0f19]/95 text-white font-extrabold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
                          {translated.category}
                        </span>
                        {article.isBreaking && (
                          <span className="bg-red-600 text-white font-extrabold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded shadow animate-pulse">
                            {lang === "hi" ? "ब्रेकिंग" : "BREAKING"}
                          </span>
                        )}
                      </div>
                      {/* Dark gradient blur over image bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent pointer-events-none" />
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <h4 className="text-[15px] font-extrabold text-gray-900 dark:text-zinc-100 line-clamp-2 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                          {translated.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                          {translated.summary}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-gray-50 dark:border-zinc-900/60 flex justify-between items-center text-[10.5px] text-gray-400 dark:text-zinc-500 font-sans">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-semibold text-gray-700 dark:text-zinc-300">{translated.author}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatHindiDate(article.createdAt).split("|")[0]}
                          </span>
                        </div>
                        <span className="font-medium text-gray-400">{article.views} {lang === "hi" ? "व्यूज" : "views"}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6. Inline Graphic Banner Promotion (Placed dynamically midway) */}
          {inlineAd && articles.length > 2 && (
            <div className="bg-stone-50 dark:bg-zinc-900/40 rounded-xl overflow-hidden shadow-xs border border-gray-100 dark:border-zinc-800 p-4 transition text-center select-none relative font-sans">
              <span className="absolute top-1 right-1 text-[8px] font-extrabold uppercase bg-gray-100 dark:bg-zinc-800 text-gray-400 px-1 py-0.5 rounded leading-none select-none">
                PROMOTED CONTENT
              </span>
              <a
                href={inlineAd.targetUrl}
                className="flex flex-col sm:flex-row items-center justify-between gap-4 py-1.5 px-3 hover:text-red-600"
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-12 h-12 rounded bg-red-600 flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6 text-yellow-300 animate-pulse" />
                  </div>
                  <div>
                    <h5 className="text-[13.5px] font-bold text-gray-800 dark:text-zinc-200">
                      {inlineAd.title}
                    </h5>
                    <p className="text-[11px] text-gray-500 dark:text-zinc-400">
                      {lang === "hi" 
                        ? "मशहूर अबुआ राष्ट्रीय योजनाओं की पूर्ण मार्गदर्शिका और डायरेक्ट लिंक्स।" 
                        : "Full guide and direct links to popular state-sponsored social campaigns."}
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-red-600 text-white font-bold hover:bg-red-700 text-xs transition flex items-center gap-1.5 shrink-0 cursor-pointer rounded-lg">
                  {t.moreInfo}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
