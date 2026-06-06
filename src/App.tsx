import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import BreakingNewsTicker from "./components/BreakingNewsTicker";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import ArticleDetail from "./pages/ArticleDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import StaticPages from "./pages/StaticPages";

import { NewsArticle, BreakingNews, Advertisement } from "./types";

export default function App() {
  // Navigation State
  const [page, setPage] = useState<string>("home");
  const [params, setParams] = useState<Record<string, any>>({});

  // Global Content State
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [breakingNews, setBreakingNews] = useState<BreakingNews[]>([]);
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Styling & Auth Status
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [lang, setLang] = useState<"hi" | "en">(() => {
    const saved = localStorage.getItem("abua_hak_lang");
    return (saved === "en" || saved === "hi") ? saved : "hi";
  });
  const [adminToken, setAdminToken] = useState<string | null>(
    localStorage.getItem("abua_hak_auth_token")
  );

  const handleSetLang = (newLang: "hi" | "en") => {
    localStorage.setItem("abua_hak_lang", newLang);
    setLang(newLang);
  };

  // Fetch initial collections
  const loadCollections = () => {
    setIsLoading(true);
    
    // Fetch active breaking news alerts
    const fetchBreaking = fetch("/api/breaking")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setBreakingNews(data))
      .catch((err) => console.error("Error loading breaking ticker items", err));

    // Fetch active banners and promotions
    const fetchAds = fetch("/api/ads")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setAds(data))
      .catch((err) => console.error("Error loading ad materials", err));

    // Determine API path based on active query params
    let apiPath = "/api/news";
    if (page === "category" && params.category) {
      apiPath += `?category=${encodeURIComponent(params.category)}`;
    } else if (page === "home" && params.search) {
      apiPath += `?search=${encodeURIComponent(params.search)}`;
    }

    const fetchNews = fetch(apiPath)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setArticles(data))
      .catch((err) => console.error("Error synchronizing articles catalog", err));

    Promise.all([fetchBreaking, fetchAds, fetchNews]).finally(() => {
      setIsLoading(false);
    });
  };

  // Safe manual navigation wrapper (updates hash to prompt window event listener)
  const handleNavigate = (targetPage: string, pageParams: Record<string, any> = {}) => {
    let targetHash = "#/";
    if (targetPage === "category" && pageParams.category) {
      targetHash = `#/category/${pageParams.category.toLowerCase()}`;
    } else if (targetPage === "article" && pageParams.slug) {
      targetHash = `#/article/${pageParams.slug}`;
    } else if (targetPage === "admin-login" || targetPage === "admin") {
      targetHash = "#/admin";
    } else if (targetPage === "about" || targetPage === "contact" || targetPage === "privacy") {
      targetHash = `#/${targetPage}`;
    } else if (targetPage === "home" && pageParams.search) {
      targetHash = `#/search/${encodeURIComponent(pageParams.search)}`;
    } else if (targetPage === "home" && pageParams.isLive) {
      targetHash = "#/live-updates";
    }

    window.location.hash = targetHash;
  };

  // Hash parsing logic to support browser forward/back buttons
  const parseCurrentHash = () => {
    const rawHash = window.location.hash || "#/";
    
    if (rawHash === "#/" || rawHash === "") {
      setPage("home");
      setParams({});
    } else if (rawHash.startsWith("#/category/")) {
      const cat = rawHash.replace("#/category/", "");
      // Restore appropriate presentation capitalization
      const cName = cat.charAt(0).toUpperCase() + cat.slice(1);
      setPage("category");
      setParams({ category: cName });
    } else if (rawHash.startsWith("#/article/")) {
      const slug = rawHash.replace("#/article/", "");
      setPage("article");
      setParams({ slug });
    } else if (rawHash.startsWith("#/search/")) {
      const query = decodeURIComponent(rawHash.replace("#/search/", ""));
      setPage("home");
      setParams({ search: query });
    } else if (rawHash === "#/live-updates") {
      setPage("home");
      setParams({ isLive: true });
    } else if (rawHash === "#/admin") {
      // Direct routing based on active session tokens
      if (adminToken) {
        setPage("admin");
      } else {
        setPage("admin-login");
      }
      setParams({});
    } else if (rawHash === "#/about") {
      setPage("about");
      setParams({});
    } else if (rawHash === "#/contact") {
      setPage("contact");
      setParams({});
    } else if (rawHash === "#/privacy") {
      setPage("privacy");
      setParams({});
    } else {
      // Fallback
      setPage("home");
      setParams({});
    }
  };

  // Listen for hash modifications and parse changes
  useEffect(() => {
    parseCurrentHash();
    window.addEventListener("hashchange", parseCurrentHash);
    return () => {
      window.removeEventListener("hashchange", parseCurrentHash);
    };
  }, [adminToken]);

  // Reload collections whenever core filters or page changes
  useEffect(() => {
    loadCollections();
  }, [page, params.category, params.search]);

  // Dark mode trigger effect
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // Admin login callbacks
  const handleAdminLoginSuccess = (token: string) => {
    localStorage.setItem("abua_hak_auth_token", token);
    setAdminToken(token);
    setPage("admin");
    window.location.hash = "#/admin";
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("abua_hak_auth_token");
    setAdminToken(null);
    setPage("home");
    window.location.hash = "#/";
  };

  const handleClearFilters = () => {
    window.location.hash = "#/";
  };

  // Trending articles calculation (Top views from standard catalog)
  const trendingArticles = [...articles].sort((a, b) => b.views - a.views).slice(0, 5);

  const isFullDashboardView = page === "admin";
  const isLoginPageView = page === "admin-login";

  return (
    <div className={`min-h-screen flex flex-col justify-between ${darkMode ? "dark bg-zinc-950 text-zinc-100" : "bg-slate-50 text-gray-900"} transition-colors`}>
      {/* Do not render standard headers and tickers if editors are logged in and looking at full dashboard panels */}
      {!isFullDashboardView && !isLoginPageView && (
        <>
          <Header
            currentCategory={(page === "category" ? params.category : "")}
            onNavigate={handleNavigate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            lang={lang}
            setLang={handleSetLang}
          />
          <BreakingNewsTicker
            breakingNewsList={breakingNews}
            onNavigate={handleNavigate}
            lang={lang}
          />
        </>
      )}

      {/* Main Container Layout */}
      {isFullDashboardView ? (
        <main className="flex-1 transition-colors bg-slate-50 dark:bg-zinc-950">
          <AdminDashboard
            token={adminToken || ""}
            onLogout={handleAdminLogout}
            onNavigate={handleNavigate}
          />
        </main>
      ) : isLoginPageView ? (
        <main className="flex-1 transition-colors">
          <AdminLogin
            onLoginSuccess={handleAdminLoginSuccess}
            onNavigate={handleNavigate}
          />
        </main>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 py-6 md:py-9">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Left Content Area (Changes according to active router tags) */}
            <div className="flex-1 w-full order-1">
              {page === "home" && (
                <Home
                  articles={articles}
                  ads={ads}
                  isLoading={isLoading}
                  activeCategory={null}
                  activeSearch={params.search || null}
                  isLiveUpdatesActive={params.isLive || false}
                  onNavigate={handleNavigate}
                  onClearFilters={handleClearFilters}
                  lang={lang}
                />
              )}
              {page === "category" && (
                <Home
                  articles={articles}
                  ads={ads}
                  isLoading={isLoading}
                  activeCategory={params.category}
                  activeSearch={null}
                  onNavigate={handleNavigate}
                  onClearFilters={handleClearFilters}
                  lang={lang}
                />
              )}
              {page === "article" && (
                <ArticleDetail
                  articleSlug={params.slug}
                  allArticles={articles}
                  onNavigate={handleNavigate}
                  lang={lang}
                />
              )}
              {(page === "about" || page === "contact" || page === "privacy") && (
                <StaticPages
                  pageType={page as "about" | "contact" | "privacy"}
                  onNavigate={handleNavigate}
                  lang={lang}
                />
              )}
            </div>

            {/* Sidebar Columns (Hidden during active detail/article screen on smaller devices for desktop-precision width readability) */}
            <div className="order-2 w-full lg:w-auto shrink-0 font-sans">
              <Sidebar
                trendingArticles={trendingArticles}
                ads={ads}
                onNavigate={handleNavigate}
                lang={lang}
              />
            </div>

          </div>
        </main>
      )}

      {/* Standard structural footers */}
      {!isLoginPageView && !isFullDashboardView && (
        <Footer onNavigate={handleNavigate} lang={lang} />
      )}
    </div>
  );
}
