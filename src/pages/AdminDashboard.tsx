import React, { useState, useEffect } from "react";
import { NewsArticle, BreakingNews, Advertisement, AnalyticsSummary } from "../types";
import { 
  BarChart, List, Tag, FileText, Image, ChevronRight, AlertCircle, CheckCircle, 
  Trash2, Edit, Plus, LogOut, Radio, Eye, Newspaper, MessageSquare, Award, Monitor 
} from "lucide-react";

interface AdminDashboardProps {
  token: string;
  onLogout: () => void;
  onNavigate: (page: string, params?: Record<string, any>) => void;
}

export default function AdminDashboard({ token, onLogout, onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"analytics" | "articles" | "breaking" | "ads">("analytics");
  
  // Analytics
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  
  // Lists
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [breakingList, setBreakingList] = useState<BreakingNews[]>([]);
  const [adsList, setAdsList] = useState<Advertisement[]>([]);

  // Editing Forms and Modals
  const [editingArticle, setEditingArticle] = useState<Partial<NewsArticle> | null>(null);
  const [isArticleFormOpen, setIsArticleFormOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showError("कृपया केवल चित्र फ़ाइल ही अपलोड करें।");
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;

      fetch("/api/admin/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
          base64Data
        })
      })
        .then(res => {
          if (!res.ok) throw new Error("चित्र अपलोड करने में विफल।");
          return res.json();
        })
        .then(data => {
          if (data.success && data.url) {
            setEditingArticle(prev => prev ? { ...prev, image: data.url } : null);
            showSuccess("छवि सफलतापूर्वक अपलोड की गई।");
          } else {
            throw new Error("सर्वर से अमान्य प्रतिक्रिया मिली।");
          }
        })
        .catch(err => {
          console.error("Upload error", err);
          showError(err.message || "अपलोड करने में त्रुटि।");
        })
        .finally(() => {
          setIsUploading(false);
        });
    };

    reader.onerror = () => {
      showError("फ़ाइल पढ़ने में विफलता।");
      setIsUploading(false);
    };

    reader.readAsDataURL(file);
  };

  // Breaking Form
  const [newBreakingText, setNewBreakingText] = useState("");

  // Ad Form
  const [newAd, setNewAd] = useState<Partial<Advertisement>>({
    title: "", imageUrl: "", targetUrl: "", position: "sidebar", active: true
  });
  const [isAdFormOpen, setIsAdFormOpen] = useState(false);

  // Log/Feedback triggers
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Categories list
  const categories = ["Jharkhand", "India", "World", "Politics", "Sports", "Entertainment", "Technology", "Education", "Jobs"];

  // Fetch all states initially
  const loadAllData = () => {
    // 1. Fetch Analytics
    fetch("/api/admin/analytics", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setAnalytics(data))
      .catch(err => console.error("Error loading analytics", err));

    // 2. Fetch all Articles
    fetch("/api/admin/news", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setArticles(data))
      .catch(err => console.error("Error loading articles", err));

    // 3. Fetch Breaking News
    fetch("/api/admin/breaking", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setBreakingList(data))
      .catch(err => console.error("Error loading breaking", err));

    // 4. Fetch Ads
    fetch("/api/admin/ads", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setAdsList(data))
      .catch(err => console.error("Error loading ads", err));
  };

  useEffect(() => {
    loadAllData();
  }, [token]);

  // Show status popup
  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 5050);
  };
  const showError = (msg: string) => {
    setErrorMsg(msg);
    setTimeout(() => setErrorMsg(""), 5050);
  };

  // --- Article operations ---
  const handleArticleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle.title || !editingArticle.content || !editingArticle.category) {
      showError("शीर्षक, सामग्री और श्रेणी भरना अनिवार्य है।");
      return;
    }

    const isEdit = !!editingArticle.id;
    const url = isEdit ? `/api/admin/news/${editingArticle.id}` : "/api/admin/news";
    const method = isEdit ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(editingArticle)
    })
      .then(res => {
        if (!res.ok) throw new Error("लेख सहेजने में त्रुटि आई।");
        return res.json();
      })
      .then(() => {
        showSuccess(`लेख सफलतापूर्वक ${isEdit ? "संशोधित" : "प्रकाशित"} कर दिया गया है।`);
        setIsArticleFormOpen(false);
        setEditingArticle(null);
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  const handleArticleDelete = (id: string) => {
    if (!confirm("क्या आप वास्तव में इस लेख को हटाना चाहते हैं?")) return;
    fetch(`/api/admin/news/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("हटाने में विफलता");
        return res.json();
      })
      .then(() => {
        showSuccess("लेख सफलतापूर्वक हटा दिया गया है।");
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  // --- Breaking operations ---
  const handleBreakingAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBreakingText.trim()) return;

    fetch("/api/admin/breaking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ text: newBreakingText.trim(), active: true })
    })
      .then(res => {
        if (!res.ok) throw new Error("प्रविष्टि सहेजने में असमर्थ");
        return res.json();
      })
      .then(() => {
        showSuccess("नया ब्रेकिंग न्यूज़ अलर्ट जोड़ा गया है।");
        setNewBreakingText("");
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  const handleBreakingToggle = (id: string, currentActive: boolean) => {
    fetch(`/api/admin/breaking/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ active: !currentActive })
    })
      .then(() => {
        showSuccess("ब्रेकिंग न्यूज़ की सक्रियता स्थिति बदली गई।");
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  const handleBreakingDelete = (id: string) => {
    fetch(`/api/admin/breaking/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(() => {
        showSuccess("ब्रेकिंग न्यूज़ अलर्ट हटाया गया।");
        loadAllData();
      })
      .catch(err => showError(err.message));
  };


  // --- Ad operations ---
  const handleAdAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAd.title || !newAd.imageUrl) {
      showError("विज्ञापन शीर्षक और चित्र यूआरएल आवश्यक हैं।");
      return;
    }

    fetch("/api/admin/ads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(newAd)
    })
      .then(res => {
        if (!res.ok) throw new Error("विज्ञापन सहेजने में विफल।");
        return res.json();
      })
      .then(() => {
        showSuccess("नया विज्ञापन बैनर जोड़ा गया।");
        setNewAd({ title: "", imageUrl: "", targetUrl: "", position: "sidebar", active: true });
        setIsAdFormOpen(false);
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  const handleAdToggle = (id: string, currentActive: boolean) => {
    fetch(`/api/admin/ads/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ active: !currentActive })
    })
      .then(() => {
        showSuccess("विज्ञापन बैनर की स्थिति अपडेट हुई।");
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  const handleAdDelete = (id: string) => {
    fetch(`/api/admin/ads/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(() => {
        showSuccess("विज्ञापन बैनर हटाया गया।");
        loadAllData();
      })
      .catch(err => showError(err.message));
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 font-sans space-y-7" id="admin_dashboard_root">
      
      {/* 1. Header Admin Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-950 text-white rounded-2xl p-5 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center animate-pulse">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-wide flex items-center gap-1.5 uppercase text-white">
              अबुआ हक <span className="text-xs bg-red-600 px-1.5 py-0.5 rounded ml-1 leading-none">ADMIN CORE</span>
            </h1>
            <p className="text-[11px] text-gray-400 mt-0.5">संपादकीय रिपोर्टिंग पैनल और सामग्री नियंत्रण केंद्र।</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("home")}
            className="px-4 py-2 border border-zinc-800 hover:bg-zinc-900 text-xs font-bold rounded-lg transition"
          >
            लाइव पोर्टल देखें
          </button>
          <button
            onClick={onLogout}
            className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-xs font-extrabold rounded-lg transition flex items-center gap-1.5 cursor-pointer"
            id="admin_logout_btn"
          >
            <LogOut className="w-3.5 h-3.5" />
            लॉगआउट
          </button>
        </div>
      </div>

      {/* 2. Messages */}
      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-400 text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-2 animate-pulse">
          <CheckCircle className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-400 text-red-600 dark:text-red-400 text-xs flex items-center gap-2 animate-bounce">
          <AlertCircle className="w-4 h-4" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 3. Dashboard Navigation Tabs */}
      <div className="flex border-b border-gray-250 dark:border-zinc-800 overflow-x-auto select-none scroller-hidden">
        <button
          onClick={() => setActiveTab("analytics")}
          className={`py-3 px-5 text-xs font-extrabold border-b-2 whitespace-nowrap tracking-wider uppercase transition flex items-center gap-2 ${
            activeTab === "analytics"
              ? "border-red-600 text-gray-900 dark:text-white font-black"
              : "border-transparent text-gray-400 hover:text-gray-900 dark:hover:text-zinc-300"
          }`}
          id="tab_analytics"
        >
          <BarChart className="w-4 h-4 text-red-600" />
          पैनल अनालिटिक्स
        </button>
        <button
          onClick={() => setActiveTab("articles")}
          className={`py-3 px-5 text-xs font-extrabold border-b-2 whitespace-nowrap tracking-wider uppercase transition flex items-center gap-2 ${
            activeTab === "articles"
              ? "border-red-600 text-gray-900 dark:text-white font-black"
              : "border-transparent text-gray-400 hover:text-gray-900"
          }`}
          id="tab_articles"
        >
          <List className="w-4 h-4 text-red-600" />
          समाचार लेख प्रबंधन ({articles.length})
        </button>
        <button
          onClick={() => setActiveTab("breaking")}
          className={`py-3 px-5 text-xs font-extrabold border-b-2 whitespace-nowrap tracking-wider uppercase transition flex items-center gap-2 ${
            activeTab === "breaking"
              ? "border-red-600 text-gray-900 dark:text-white font-black"
              : "border-transparent text-gray-400 hover:text-gray-900"
          }`}
          id="tab_breaking"
        >
          <Radio className="w-4 h-4 text-red-600" />
          ताज़ा ब्रेकिंग अलर्ट ({breakingList.length})
        </button>
        <button
          onClick={() => setActiveTab("ads")}
          className={`py-3 px-5 text-xs font-extrabold border-b-2 whitespace-nowrap tracking-wider uppercase transition flex items-center gap-2 ${
            activeTab === "ads"
              ? "border-red-600 text-gray-900 dark:text-white font-black"
              : "border-transparent text-gray-400 hover:text-gray-900"
          }`}
          id="tab_ads"
        >
          <Monitor className="w-4 h-4 text-red-600" />
          विज्ञापन प्रबंधन ({adsList.length})
        </button>
      </div>

      {/* 4. ACTIVE TAB VIEWS */}

      {/* Tab A: Analytics Display Dashboard */}
      {activeTab === "analytics" && analytics && (
        <div className="space-y-6 animate-fade-in" id="panel_analytics_view">
          {/* Main metrics grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 p-5 rounded-xl shadow-xs text-center space-y-1">
              <Eye className="w-6 h-6 text-red-600 mx-auto" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">कुल पाठकों के व्यूज</p>
              <h3 className="text-xl sm:text-2xl font-black text-gray-800 dark:text-white">{analytics.totalViews}</h3>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 p-5 rounded-xl shadow-xs text-center space-y-1">
              <Newspaper className="w-6 h-6 text-emerald-600 mx-auto" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">प्रकाशित लेख</p>
              <h3 className="text-xl sm:text-2xl font-black text-gray-800 dark:text-white">{analytics.totalArticles}</h3>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 p-5 rounded-xl shadow-xs text-center space-y-1">
              <MessageSquare className="w-6 h-6 text-sky-600 mx-auto" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">कुल पाठकों की राय</p>
              <h3 className="text-xl sm:text-2xl font-black text-gray-800 dark:text-white">{analytics.totalComments}</h3>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 p-5 rounded-xl shadow-xs text-center space-y-1">
              <Monitor className="w-6 h-6 text-yellow-600 mx-auto" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none font-sans">सक्रिय विज्ञापन</p>
              <h3 className="text-xl sm:text-2xl font-black text-gray-800 dark:text-white">{analytics.activeAdsCount}</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Top performing articles list */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-1.5 border-b border-gray-150 p-1 pb-3 mb-4 uppercase">
                <Award className="w-4 h-4 text-red-600" />
                शीर्ष मुख्य ख़बरें (Popular Publications)
              </h3>
              <div className="space-y-4">
                {analytics.topArticles.map((art, idx) => (
                  <div
                    key={art.slug}
                    onClick={() => onNavigate("article", { slug: art.slug })}
                    className="flex justify-between items-center group cursor-pointer border-b border-gray-50 dark:border-zinc-900/40 pb-2.5 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-extrabold bg-red-50 text-red-600 px-2 py-0.5 rounded font-mono">
                        #{idx + 1}
                      </span>
                      <h4 className="text-xs font-bold text-gray-800 dark:text-zinc-200 line-clamp-1 group-hover:text-red-600 group-hover:underline">
                        {art.title}
                      </h4>
                    </div>
                    <span className="text-[11px] text-gray-400 shrink-0">{art.views} व्यूज</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category ratios */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 rounded-xl p-5 shadow-xs">
              <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-1.5 border-b border-gray-150 p-1 pb-3 mb-4 uppercase">
                <Tag className="w-4 h-4 text-emerald-600" />
                श्रेणियों के आधार पर वितरण (Category Balance)
              </h3>
              <div className="space-y-3 font-sans">
                {Object.entries(analytics.articlesByCategory).map(([cat, val]) => (
                  <div key={cat} className="flex justify-between items-center text-xs text-gray-600 dark:text-zinc-400">
                    <span className="font-semibold">{cat}</span>
                    <div className="flex items-center gap-2 w-2/3">
                      <div className="flex-1 bg-gray-100 dark:bg-zinc-850 rounded-full h-2">
                        <div 
                          className="bg-red-600 h-2 rounded-full" 
                          style={{ width: `${Math.min(100, (Number(val) / Number(analytics.totalArticles)) * 100)}%` }} 
                        />
                      </div>
                      <span className="text-[11px] font-bold">{val} लेख</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Tab B: News Articles Master Control */}
      {activeTab === "articles" && (
        <div className="space-y-5 animate-fade-in" id="panel_articles_editor">
          
          <div className="flex justify-between items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 select-none">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">समाचार सूची (Articles Repo)</h3>
            <button
              onClick={() => {
                setEditingArticle({
                  title: "", summary: "", content: "", category: "Jharkhand", image: "", author: "स्थानीय संपादक Desk", isBreaking: false, status: "published"
                });
                setIsArticleFormOpen(true);
              }}
              className="bg-red-600 hover:bg-red-700 text-white font-bold p-2.5 px-4 rounded-lg text-xs leading-none transition duration-150 flex items-center gap-1.5 cursor-pointer shadow-md shadow-red-900/10"
              id="btn_create_new_article"
            >
              <Plus className="w-4 h-4" />
              नया लेख लिखें
            </button>
          </div>

          {/* Interactive Form Drawer */}
          {isArticleFormOpen && editingArticle && (
            <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-xl p-5 sm:p-7 space-y-5 shadow-lg relative">
              <h3 className="text-base font-extrabold text-gray-900 dark:text-white border-b border-gray-100 dark:border-zinc-850 pb-3 uppercase">
                {editingArticle.id ? "लेख संशोधित करें" : "नया समाचार लेख लिखें (Post Article)"}
              </h3>

              <form onSubmit={handleArticleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">समाचार शीर्षक * (Headline)</label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. सोहराय कला को जीआई टैग मिला"
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-850 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={editingArticle.title || ""}
                      onChange={(e) => setEditingArticle({...editingArticle, title: e.target.value})}
                      id="form_article_title"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">श्रेणी * (Category)</label>
                    <select
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-850 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={editingArticle.category || ""}
                      onChange={(e) => setEditingArticle({...editingArticle, category: e.target.value})}
                      id="form_article_category"
                    >
                      {categories.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">लेखक का नाम</label>
                    <input
                      type="text"
                      placeholder="उदा. राजेश उरांव"
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-850 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={editingArticle.author || ""}
                      onChange={(e) => setEditingArticle({...editingArticle, author: e.target.value})}
                      id="form_article_author"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">समाचार की मुख्य फोटो (Upload Photo)</label>
                    <div className="flex items-center gap-4">
                      {editingArticle.image ? (
                        <div className="relative w-16 h-16 group/img border border-gray-200 dark:border-zinc-800 rounded-lg overflow-hidden shrink-0 bg-gray-50">
                          <img src={editingArticle.image} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setEditingArticle({...editingArticle, image: ""})}
                            className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 flex items-center justify-center text-white text-[10px] font-bold transition cursor-pointer"
                          >
                            हटाएं
                          </button>
                        </div>
                      ) : (
                        <div className="w-16 h-16 bg-gray-100 dark:bg-zinc-850 rounded-lg border-2 border-dashed border-gray-300 dark:border-zinc-700 flex items-center justify-center shrink-0">
                          <Image className="w-6 h-6 text-gray-400" />
                        </div>
                      )}
                      <div className="flex-1">
                        <label className="inline-flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-black rounded-lg cursor-pointer transition active:scale-95 shadow-sm">
                          <Plus className="w-3.5 h-3.5 mr-1.5" />
                          {isUploading ? "अपलोड हो रहा है..." : (editingArticle.image ? "फाइल बदलें" : "गैलरी से फोटो चुनें")}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                            disabled={isUploading}
                          />
                        </label>
                        <p className="text-[9px] text-gray-400 mt-1">PNG, JPG, JPEG या GIF चित्र फ़ाइल का चयन करें।</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">संक्षिप्त विवरण (Summary - 100 to 150 characters)</label>
                  <input
                    type="text"
                    placeholder="खबर का छोटा सार जो मुख्य पृष्ठ पर दिखेगा..."
                    className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-850 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                    value={editingArticle.summary || ""}
                    onChange={(e) => setEditingArticle({...editingArticle, summary: e.target.value})}
                    id="form_article_summary"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-1.5">मुख्य समाचार सामग्री (Main Body Content - Supports spacing)</label>
                  <textarea
                    rows={8}
                    required
                    placeholder="खबर का संपूर्ण विस्तृत विवरण यहाँ विस्तार से दर्ज करें..."
                    className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-850 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                    value={editingArticle.content || ""}
                    onChange={(e) => setEditingArticle({...editingArticle, content: e.target.value})}
                    id="form_article_content"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-5 p-4.5 bg-gray-50 dark:bg-zinc-950 rounded-xl border border-gray-250/40 select-none text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-zinc-300 font-bold">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-red-600 rounded"
                      checked={!!editingArticle.isBreaking}
                      onChange={(e) => setEditingArticle({...editingArticle, isBreaking: e.target.checked})}
                      id="form_article_is_breaking"
                    />
                    इसे 'ब्रेकिंग न्यूज़' में शामिल करें
                  </label>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-gray-500">प्रकाशन स्थिति (Status):</span>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value="published"
                        className="accent-red-600"
                        checked={editingArticle.status === "published"}
                        onChange={() => setEditingArticle({...editingArticle, status: "published"})}
                        id="form_article_status_pub"
                      />
                      प्रकाशित (Published)
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        value="draft"
                        className="accent-red-600"
                        checked={editingArticle.status === "draft"}
                        onChange={() => setEditingArticle({...editingArticle, status: "draft"})}
                        id="form_article_status_draft"
                      />
                      ड्राफ्ट (Draft)
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-3.5 select-none pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsArticleFormOpen(false);
                      setEditingArticle(null);
                    }}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition"
                    id="form_article_cancel"
                  >
                    रद्द करें
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition uppercase tracking-wider cursor-pointer active:scale-95 shadow"
                    id="form_article_save_btn"
                  >
                    सहेजें (Save Publication)
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Articles list table */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-xl shadow-xs overflow-x-auto">
            <table className="w-full text-xs text-left text-gray-500 font-sans select-none">
              <thead className="bg-[#0b0f19] text-white text-[11px] tracking-wide uppercase select-none">
                <tr>
                  <th className="py-3 px-4">हेडलाइन</th>
                  <th className="py-3 px-4">कैटेगरी</th>
                  <th className="py-3 px-4">लेखक</th>
                  <th className="py-3 px-4">व्यूज</th>
                  <th className="py-3 px-4">स्थिति</th>
                  <th className="py-3 px-4 text-right">क्रियाएं</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-gray-700 dark:text-zinc-300">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-gray-50 dark:hover:bg-zinc-950/40">
                    <td className="py-3.5 px-4 font-bold text-gray-900 dark:text-white max-w-sm shrink">
                      <div className="line-clamp-1">{art.title}</div>
                      {art.isBreaking && (
                        <span className="inline-block mt-1 text-[8.5px] bg-red-600 text-white px-1.5 py-0.5 rounded uppercase tracking-widest font-black animate-pulse leading-none">
                          BREAKING
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">{art.category}</td>
                    <td className="py-3 px-4">{art.author}</td>
                    <td className="py-3 px-4">{art.views || 0}</td>
                    <td className="py-3 px-4">
                      {art.status === "published" ? (
                        <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-extrabold text-[10px]">प्रकाशित</span>
                      ) : (
                        <span className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded font-extrabold text-[10px]">ड्राफ्ट</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex justify-end gap-2.5">
                        <button
                          onClick={() => {
                            setEditingArticle(art);
                            setIsArticleFormOpen(true);
                          }}
                          className="p-1.5 bg-gray-50 border border-gray-100 hover:border-red-600 rounded text-gray-500 hover:text-red-600 transition"
                          title="एडिट करें"
                          id={`btn_edit_article_${art.id}`}
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleArticleDelete(art.id)}
                          className="p-1.5 bg-gray-50 border border-gray-100 hover:border-red-600 rounded text-gray-400 hover:text-red-600 transition"
                          title="हटाएं"
                          id={`btn_delete_article_${art.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* Tab C: Breaking Marquee Ticker Controller */}
      {activeTab === "breaking" && (
        <div className="space-y-6 animate-fade-in" id="panel_breaking_controller">
          
          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-xl p-5 shadow-xs">
            <h3 className="text-sm font-bold text-gray-800 dark:text-zinc-100 mb-4 uppercase border-b border-gray-50 pb-2 flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-red-600" />
              नया ब्रेकिंग न्यूज़ फ्लैश अलर्ट जोड़ें (Add Flash News Alert)
            </h3>
            
            <form onSubmit={handleBreakingAdd} className="flex gap-3">
              <input
                type="text"
                required
                placeholder="उदा. ब्रेकिंग: झारखंड बोर्ड का परिणाम जारी हुआ; छात्र यहाँ रोल कोड के साथ जांचें।"
                className="flex-1 text-xs p-3.5 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                value={newBreakingText}
                onChange={(e) => setNewBreakingText(e.target.value)}
                id="breaking_input_field"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-extrabold px-6 rounded-lg text-xs tracking-wider transition uppercase cursor-pointer shrink-0 active:scale-95 flex items-center gap-1.5"
                id="breaking_add_btn"
              >
                <Plus className="w-4 h-4" />
                सूची में जोड़ें
              </button>
            </form>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-850 rounded-xl overflow-hidden shadow-xs">
            <table className="w-full text-xs text-left text-gray-500 font-sans select-none">
              <thead className="bg-[#0b0f19] text-white text-[11px] tracking-wide uppercase">
                <tr>
                  <th className="py-3 px-4">समाचार विवरण</th>
                  <th className="py-3 px-4">सक्रिय स्थिति</th>
                  <th className="py-3 px-4 text-right">क्रिया</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800 text-gray-700 dark:text-zinc-300">
                {breakingList.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-zinc-950/40">
                    <td className="py-4 px-4 font-bold">{item.text}</td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => handleBreakingToggle(item.id, item.active)}
                        className={`text-[10px] font-extrabold px-3 py-1 rounded-full transition-colors leading-none cursor-pointer ${
                          item.active 
                            ? "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-zinc-800" 
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                        id={`btn_toggle_breaking_${item.id}`}
                      >
                        {item.active ? "सक्रिय (Live)" : "निष्क्रिय"}
                      </button>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => handleBreakingDelete(item.id)}
                        className="p-1.5 border border-transparent rounded text-gray-400 hover:text-red-600 hover:bg-red-50 transition"
                        title="हटाएं"
                        id={`btn_delete_breaking_${item.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* Tab D: Banner Advert Space Control */}
      {activeTab === "ads" && (
        <div className="space-y-6 animate-fade-in" id="panel_ads_controller">
          
          <div className="flex justify-between items-center bg-gray-50 dark:bg-zinc-900 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 select-none">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">विज्ञापन प्रबंधन (Ad Banners)</h3>
            <button
              onClick={() => setIsAdFormOpen(!isAdFormOpen)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold p-2.5 px-4 rounded-lg text-xs leading-none transition flex items-center gap-1.5 cursor-pointer"
              id="btn_toggle_ad_form"
            >
              <Plus className="w-4 h-4" />
              नया विज्ञापन जोड़ें
            </button>
          </div>

          {/* Ad Create Form */}
          {isAdFormOpen && (
            <div className="bg-white dark:bg-zinc-900 border border-gray-150 bg-gray-50 rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">नया प्रायोजित बैनर बनाएं</h4>
              <form onSubmit={handleAdAdd} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">विज्ञापन शीर्षक *</label>
                    <input
                      type="text"
                      required
                      placeholder="बैनर का नाम"
                      className="w-full p-2.5 border rounded-lg dark:bg-zinc-950 text-gray-800 dark:text-white border-zinc-700"
                      value={newAd.title}
                      onChange={(e) => setNewAd({...newAd, title: e.target.value})}
                      id="ad_form_title"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">विज्ञापन स्थान (Position) *</label>
                    <select
                      className="w-full p-2.5 border rounded-lg dark:bg-zinc-950 text-gray-800 dark:text-white border-zinc-700"
                      value={newAd.position}
                      onChange={(e) => setNewAd({...newAd, position: e.target.value as any})}
                      id="ad_form_position"
                    >
                      <option value="top_banner">शीर्ष बैनर (Top banner - Large horizontal)</option>
                      <option value="sidebar">साइडबार स्क्वायर (Sidebar - Square)</option>
                      <option value="inline">इनलाइन मध्यम बैनर (Inline banner)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">छवि यूआरएल * (Image URL)</label>
                    <input
                      type="text"
                      required
                      placeholder="https://images.unsplash.com/..."
                      className="w-full p-2.5 border rounded-lg dark:bg-zinc-950 text-gray-800 dark:text-white border-zinc-700"
                      value={newAd.imageUrl}
                      onChange={(e) => setNewAd({...newAd, imageUrl: e.target.value})}
                      id="ad_form_img"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-500 mb-1">लक्ष्य लिंक (Target Link URL)</label>
                    <input
                      type="text"
                      placeholder="उदा. #/contact"
                      className="w-full p-2.5 border rounded-lg dark:bg-zinc-950 text-gray-800 dark:text-white border-zinc-700"
                      value={newAd.targetUrl}
                      onChange={(e) => setNewAd({...newAd, targetUrl: e.target.value})}
                      id="ad_form_target"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3.5 select-none pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAdFormOpen(false)}
                    className="px-4 py-2 bg-gray-150 text-zinc-650 text-xs font-bold rounded-lg transition"
                  >
                    रद्द करें
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition"
                    id="ad_submit_save_btn"
                  >
                    विज्ञापन प्रकाशित करें
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Ads list representation */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {adsList.map((ad) => (
              <div
                key={ad.id}
                className="bg-white dark:bg-zinc-900 border border-gray-150 dark:border-zinc-800 rounded-xl p-4.5 space-y-3 shadow-xs relative flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="relative h-28 w-full overflow-hidden rounded-lg bg-gray-100">
                    <img src={ad.imageUrl} alt={ad.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 text-[9px] uppercase font-black bg-zinc-950/80 text-white px-2 py-0.5 rounded shadow">
                      {ad.position}
                    </span>
                  </div>
                  <h4 className="text-xs font-extrabold text-gray-800 dark:text-zinc-200 line-clamp-1">{ad.title}</h4>
                  <p className="text-[10px] text-gray-400 font-mono truncate">{ad.targetUrl}</p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-gray-50 select-none">
                  <button
                    onClick={() => handleAdToggle(ad.id, ad.active)}
                    className={`text-[10px] font-extrabold px-2.5 py-1 rounded transition-colors ${
                      ad.active ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                    id={`btn_toggle_ad_${ad.id}`}
                  >
                    {ad.active ? "सक्रिय" : "निष्क्रिय"}
                  </button>
                  <button
                    onClick={() => handleAdDelete(ad.id)}
                    className="p-1.5 rounded text-gray-400 hover:text-red-650 hover:bg-red-50 transition"
                    id={`btn_delete_ad_${ad.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
