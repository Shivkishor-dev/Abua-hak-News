import React, { useState, useEffect } from "react";
import { Search, Menu, X, Sun, Moon, Radio, MapPin, Calendar } from "lucide-react";
import { translations } from "../utils/translations";

interface HeaderProps {
  currentCategory: string;
  onNavigate: (page: string, params?: Record<string, any>) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  lang: "hi" | "en";
  setLang: (val: "hi" | "en") => void;
}

export default function Header({ currentCategory, onNavigate, darkMode, setDarkMode, lang, setLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentDateString, setCurrentDateString] = useState("");

  const t = translations[lang];

  useEffect(() => {
    if (lang === "hi") {
      setCurrentDateString("शुक्रवार, 5 जून 2026 | ज्येष्ठ कृष्ण पंचमी, संवत 2083");
    } else {
      setCurrentDateString("Friday, June 5, 2026 | Jyeshtha Krishna Panchami, Samvat 2083");
    }
  }, [lang]);

  const categories = [
    { name: lang === "hi" ? "झारखंड" : "Jharkhand", key: "Jharkhand" },
    { name: lang === "hi" ? "देश" : "National", key: "India" },
    { name: lang === "hi" ? "राजनीति" : "Politics", key: "Politics" },
    { name: lang === "hi" ? "खेल" : "Sports", key: "Sports" },
    { name: lang === "hi" ? "मनोरंजन" : "Entertainment", key: "Entertainment" },
    { name: lang === "hi" ? "टेक" : "Tech", key: "Technology" },
    { name: lang === "hi" ? "शिक्षा" : "Education", key: "Education" },
    { name: lang === "hi" ? "नौकरियां" : "Jobs", key: "Jobs" },
    { name: lang === "hi" ? "देश-विदेश" : "World", key: "World" },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate("home", { search: searchQuery.trim() });
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors shadow-sm">
      {/* Upper bar: Date, Weather, Live Badge, Mini Links */}
      <div className="bg-zinc-100 dark:bg-zinc-900 text-xs text-gray-500 dark:text-zinc-400 py-2 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-red-600" />
              {currentDateString}
            </span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-600" />
              {t.weatherInfo}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate("home", { isLive: true })}
              className="flex items-center gap-1.5 px-2 py-0.5 bg-red-600 text-white rounded font-bold animate-pulse text-[10px] uppercase tracking-wider cursor-pointer"
              id="header_live_tv_btn"
            >
              <Radio className="w-3 h-3" />
              {t.liveUpdates}
            </button>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onNavigate("about")}
                className="hover:text-red-600 dark:hover:text-red-400 transition cursor-pointer"
              >
                {t.aboutUs}
              </button>
              <span className="text-gray-300 dark:text-zinc-700">|</span>
              <button 
                onClick={() => onNavigate("contact")}
                className="hover:text-red-600 dark:hover:text-red-400 transition cursor-pointer"
              >
                {t.contactUs}
              </button>
              <span className="text-gray-300 dark:text-zinc-700">|</span>
              <button 
                onClick={() => onNavigate("admin-login")}
                className="hover:text-red-600 dark:hover:text-red-400 transition font-bold text-red-600 dark:text-red-400 cursor-pointer"
              >
                {t.adminPortal}
              </button>
              <span className="text-gray-300 dark:text-zinc-700">|</span>
              
              {/* Language Selector */}
              <div className="flex items-center gap-1 border border-gray-300 dark:border-zinc-700 rounded px-1.5 py-0.5 bg-white dark:bg-zinc-900 shadow-xs">
                <button
                  onClick={() => setLang("hi")}
                  className={`px-1.5 py-0.5 text-[9px] sm:text-[10px] uppercase font-bold rounded cursor-pointer transition ${
                    lang === "hi"
                      ? "bg-red-600 text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50"
                  }`}
                  title="हिन्दी"
                >
                  हिन्दी
                </button>
                <button
                  onClick={() => setLang("en")}
                  className={`px-1.5 py-0.5 text-[9px] sm:text-[10px] uppercase font-bold rounded cursor-pointer transition ${
                    lang === "en"
                      ? "bg-red-600 text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50"
                  }`}
                  title="English"
                >
                  ENG
                </button>
              </div>

              <span className="text-gray-300 dark:text-zinc-700">|</span>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300 transition cursor-pointer"
                title={darkMode ? t.toggleLightMode : t.toggleDarkMode}
                aria-label="Toggle Dark Mode"
                id="header_theme_toggle"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Bar: Brand Logo & Interactive Search Bar */}
      <div className="max-w-7xl mx-auto py-3.5 px-4 flex justify-between items-center">
        {/* Customized TV Slogan Badge & Logo */}
        <div 
          onClick={() => onNavigate("home")} 
          className="cursor-pointer flex items-center gap-3 select-none active:scale-[0.99] transition"
          id="main_logo"
        >
          {/* Logo representation styled after the provided logo schema */}
          <div className="relative group flex items-center justify-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm">
            <div className="text-center leading-[1.1]">
              <div className="text-emerald-700 dark:text-emerald-500 font-extrabold text-2xl tracking-wide select-none filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)] flex items-center gap-1">
                अबुआ
              </div>
              <div className="bg-red-600 dark:bg-red-700 text-white font-extrabold text-lg px-2 py-0.5 rounded tracking-wider flex items-center justify-center gap-1 shadow">
                हक <span className="text-xs bg-white text-red-600 font-extrabold px-1 rounded ml-1 leading-none">NEWS</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:block border-l border-gray-300 dark:border-zinc-800 pl-3">
            <p className="text-xs font-bold text-red-600 uppercase tracking-widest leading-none">{t.sloganSmall}</p>
            <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-0.5 leading-none">{t.sloganLarge}</p>
          </div>
        </div>

        {/* Global Desktop Search Field */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex relative max-w-sm w-full">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            className="w-full text-sm pl-4 pr-10 py-1.5 rounded-full border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600 transition"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="desktop_search_input"
          />
          <button 
            type="submit" 
            className="absolute right-0 top-0 bottom-0 pr-3.5 flex items-center text-gray-500 hover:text-red-600 transition cursor-pointer"
            id="desktop_search_submit"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 rounded-md text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition cursor-pointer"
            aria-label="Toggle Menu"
            id="mobile_menu_button"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Navigation Row - Desktop Only */}
      <nav className="hidden md:block bg-[#0b0f19] text-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center overflow-x-auto scroller-hidden">
            <li>
              <button
                onClick={() => onNavigate("home")}
                className={`py-3 px-5 transition text-[15px] font-medium border-b-2 hover:bg-zinc-900 border-transparent ${
                  !currentCategory ? "bg-red-600 text-white font-bold" : "text-gray-300"
                }`}
                id="nav_item_main"
              >
                {t.home}
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.key}>
                <button
                  onClick={() => onNavigate("category", { category: cat.key })}
                  className={`py-3 px-4.5 whitespace-nowrap transition text-[15px] font-medium border-b-2 hover:bg-zinc-900 ${
                    currentCategory?.toLowerCase() === cat.key.toLowerCase()
                      ? "border-red-600 bg-zinc-900 text-white font-bold"
                      : "border-transparent text-gray-300 hover:text-white"
                  }`}
                  id={`nav_item_${cat.key}`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => onNavigate("contact")}
            className="bg-red-600 hover:bg-red-700 font-semibold px-4 py-1.5 rounded text-white text-xs whitespace-nowrap hidden lg:flex items-center gap-1 select-none cursor-pointer transition active:scale-95"
            id="nav_join_btn"
          >
            {t.joinUs}
          </button>
        </div>
      </nav>

      {/* Navigation overlay and search - Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800 transition shadow-lg transition-all absolute left-0 right-0 py-4 px-4 flex flex-col gap-4">
          {/* Mobile search bar */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              className="w-full text-sm pl-4 pr-10 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600 transition"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="mobile_search_input"
            />
            <button 
              type="submit" 
              className="absolute right-0 top-0 bottom-0 pr-3 flex items-center text-gray-500 hover:text-red-600 transition"
              id="mobile_search_submit"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Mobile Navigation List */}
          <span className="text-[11px] font-bold tracking-widest text-gray-400 dark:text-zinc-500 uppercase border-b border-gray-100 dark:border-zinc-800 pb-1">
            {lang === "hi" ? "कैटेगरी" : "Categories"}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onNavigate("home");
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3 py-2 text-sm rounded ${
                !currentCategory ? "bg-red-50 text-red-600 font-bold dark:bg-zinc-900 dark:text-red-400" : "text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900"
              }`}
            >
              {t.home}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  onNavigate("category", { category: cat.key });
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 text-sm rounded transition ${
                  currentCategory?.toLowerCase() === cat.key.toLowerCase()
                    ? "bg-red-50 text-red-600 font-bold dark:bg-zinc-900 dark:text-red-400"
                    : "text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="border-t border-gray-100 dark:border-zinc-800 pt-3.5 flex flex-col gap-2 text-sm">
            <button
              onClick={() => {
                onNavigate("about");
                setMobileMenuOpen(false);
              }}
              className="text-left text-gray-600 dark:text-zinc-400 py-1"
            >
              {t.aboutUs}
            </button>
            <button
              onClick={() => {
                onNavigate("contact");
                setMobileMenuOpen(false);
              }}
              className="text-left text-gray-605 dark:text-zinc-405 py-1"
            >
              {t.contactUs}
            </button>
            <button
              onClick={() => {
                onNavigate("admin-login");
                setMobileMenuOpen(false);
              }}
              className="text-left text-red-600 dark:text-red-400 font-bold py-1"
            >
              {t.adminPortal}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
