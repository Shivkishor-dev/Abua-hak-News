import React, { useState } from "react";
import { NewsArticle, Advertisement } from "../types";
import { TrendingUp, MessageSquare, Send, Bell, HelpCircle } from "lucide-react";
import { translations, translateArticle } from "../utils/translations";

interface SidebarProps {
  trendingArticles: NewsArticle[];
  ads: Advertisement[];
  onNavigate: (page: string, params?: Record<string, any>) => void;
  lang: "hi" | "en";
}

export default function Sidebar({ trendingArticles, ads, onNavigate, lang }: SidebarProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const t = translations[lang];

  // Retrieve sidebar advertisements
  const sidebarAd = ads.find((a) => a.position === "sidebar");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <aside className="w-full lg:w-[350px] space-y-7 shrink-0" id="portal_sidebar">
      {/* 1. Interactive Custom Styled Advertisement Spacer */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 p-3 transition shadow-sm overflow-hidden text-center relative">
        <span className="absolute top-1 right-1 text-[9px] font-extrabold uppercase bg-gray-100 dark:bg-zinc-800 text-gray-400 px-1 py-0.5 rounded leading-none select-none">
          PUBLIC AD
        </span>
        <h4 className="text-[11px] font-bold text-gray-400 dark:text-zinc-500 tracking-wider mb-2 text-left uppercase">
          {t.sponsoredAd}
        </h4>
        {sidebarAd ? (
          <a
            href={sidebarAd.targetUrl}
            className="block group overflow-hidden rounded-lg relative focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
          >
            <img
              src={sidebarAd.imageUrl}
              alt={sidebarAd.title}
              className="w-full h-[250px] object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3 text-left">
              <span className="text-white text-xs font-bold leading-tight group-hover:text-yellow-300 transition-colors">
                {sidebarAd.title}
              </span>
            </div>
          </a>
        ) : (
          <div className="border-2 border-dashed border-gray-200 dark:border-zinc-800 rounded-lg p-8 py-12 flex flex-col items-center justify-center text-gray-400 font-bold text-xs select-none bg-gray-50 dark:bg-zinc-950">
            <HelpCircle className="w-8 h-8 mb-2 text-gray-300" />
            {t.placeAdHere}
            <button 
              onClick={() => onNavigate("contact")}
              className="mt-3 text-[11px] px-3 py-1 bg-red-600 text-white rounded font-bold hover:bg-red-700 transition cursor-pointer"
            >
              {t.contactUsButton}
            </button>
          </div>
        )}
      </div>

      {/* 2. Trending News Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 p-4 transition shadow-sm">
        <h3 className="text-base font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-1.5 border-b border-gray-100 dark:border-zinc-800 pb-3 mb-4 uppercase font-sans">
          <TrendingUp className="w-4 h-4 text-red-600 animate-pulse" />
          {t.trendingNews}
        </h3>

        <div className="space-y-4">
          {trendingArticles.slice(0, 5).map((article, index) => {
            const translated = translateArticle(article, lang);
            return (
              <div
                key={article.id}
                onClick={() => onNavigate("article", { slug: article.slug })}
                className="flex gap-3.5 group cursor-pointer border-b border-gray-50 dark:border-zinc-900/50 pb-3 h-20 items-stretch last:border-0 last:pb-0 select-none"
              >
                {/* Standout index styling */}
                <div className="text-3xl font-extrabold text-red-600/10 group-hover:text-red-600/30 transition-colors w-7 text-center flex items-center justify-center font-mono select-none">
                  {index + 1}
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <h4 className="text-[13.5px] font-bold text-gray-800 dark:text-zinc-200 line-clamp-2 leading-snug group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {translated.title}
                  </h4>
                  <div className="flex items-center gap-2.5 text-[10.5px] text-gray-400 dark:text-zinc-500 mt-1 font-medium font-sans">
                    <span>{translated.category}</span>
                    <span>•</span>
                    <span>{article.views} {t.views}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Newsletter Subscription Card */}
      <div className="bg-zinc-900 text-white dark:bg-zinc-950 rounded-xl p-5 shadow-inner relative overflow-hidden">
        {/* Abstract design elements to make it premium */}
        <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-red-600/10 rounded-full blur-2xl" />
        <div className="absolute -left-6 -top-6 w-24 h-24 bg-red-600/15 rounded-full blur-xl" />

        <div className="relative z-10 font-sans">
          <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center mb-3">
            <Bell className="w-4 h-4 text-white animate-bounce" />
          </div>
          <h3 className="text-base font-bold tracking-tight text-white mb-1.5 flex items-center gap-1.5">
            {t.newsletterTitle}
          </h3>
          <p className="text-xs text-gray-300 mb-4.5 leading-relaxed">
            {t.newsletterDesc}
          </p>

          {subscribed ? (
            <div className="text-center py-3 px-2 bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 rounded text-xs font-bold leading-relaxed">
              {t.subscribedSuccess}
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder={t.emailPlaceholder}
                className="flex-1 text-xs px-3.5 py-2.5 rounded-lg bg-zinc-800 dark:bg-zinc-900 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600 text-white placeholder-zinc-500 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="newsletter_email"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-2.5 rounded-lg text-xs transition cursor-pointer flex items-center justify-center shrink-0 active:scale-95"
                aria-label="Subscribe to newsletter"
                id="newsletter_submit_btn"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 4. Instant WhatsApp community promo */}
      <div className="bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-900/30 p-4 shadow-sm text-center font-sans">
        <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2">
          {t.whatsappTitle}
        </h4>
        <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed mb-3.5">
          {t.whatsappDesc}
        </p>
        <a
          href="https://wa.me/91XXXXXXXXXX"
          target="_blank"
          referrerPolicy="no-referrer"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white hover:text-emerald-50 font-bold px-5 py-2 rounded-lg text-xs tracking-wide transition shadow cursor-pointer active:scale-95"
          id="sidebar_whatsapp_join_btn"
        >
          <MessageSquare className="w-4 h-4" />
          {t.whatsappButton}
        </a>
      </div>
    </aside>
  );
}
