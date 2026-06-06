import React, { useState, useEffect } from "react";
import { NewsArticle, Comment } from "../types";
import { Clock, Eye, Send, Share2, MessageSquare, Copy, ChevronLeft, Check, Smartphone, Flame } from "lucide-react";
import { translations, translateArticle } from "../utils/translations";

interface ArticleDetailProps {
  articleSlug: string;
  allArticles: NewsArticle[];
  onNavigate: (page: string, params?: Record<string, any>) => void;
  lang: "hi" | "en";
}

export default function ArticleDetail({ articleSlug, allArticles, onNavigate, lang }: ArticleDetailProps) {
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSuccess, setCommentSuccess] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const t = translations[lang];

  // Fetch article detailed state & comments from backend
  useEffect(() => {
    setLoading(true);
    fetch(`/api/news/${articleSlug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Article content not found.");
        return res.json();
      })
      .then((data: NewsArticle) => {
        setArticle(data);
        setComments(data.comments || []);
      })
      .catch((err) => {
        console.error("Error loading article detail", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [articleSlug]);

  const handleShareWhatsApp = () => {
    if (!article) return;
    const translated = translateArticle(article, lang);
    const url = `${window.location.origin}/#/article/${article.slug}`;
    const text = `*अबुआ हक NEWS*: ${translated.title}\n\nपूरी खबर यहाँ पढ़ें:\n${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleShareSocial = (platform: "fb" | "tw") => {
    if (!article) return;
    const translated = translateArticle(article, lang);
    const url = `${window.location.origin}/#/article/${article.slug}`;
    const text = `${translated.title} - अबुआ हक NEWS`;
    let shareUrl = "";
    if (platform === "fb") {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    } else {
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    }
    window.open(shareUrl, "_blank");
  };

  const handleCopyLink = () => {
    if (!article) return;
    const url = `${window.location.origin}/#/article/${article.slug}`;
    navigator.clipboard.writeText(url).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 3000);
    });
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!article || !commentName.trim() || !commentText.trim()) return;

    fetch(`/api/news/${article.slug}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: commentName, text: commentText }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Could not post comment");
        return res.json();
      })
      .then((newComment: Comment) => {
        setComments((prev) => [newComment, ...prev]);
        setCommentName("");
        setCommentText("");
        setCommentSuccess(true);
        setTimeout(() => setCommentSuccess(false), 5000);
      })
      .catch((err) => {
        console.error("Error adding comment", err);
      });
  };

  // Find related articles (same category, excluding current)
  const relatedArticles = allArticles
    .filter((art) => art.category === article?.category && art.id !== article?.id)
    .slice(0, 3);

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

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 space-y-6 animate-pulse" id="article_detail_loading">
        <div className="bg-gray-200 dark:bg-zinc-800 h-10 w-3/4 rounded" />
        <div className="bg-gray-200 dark:bg-zinc-800 h-6 w-1/2 rounded" />
        <div className="bg-gray-200 dark:bg-zinc-800 h-[320px] rounded-xl" />
        <div className="space-y-3">
          <div className="bg-gray-200 dark:bg-zinc-800 h-4 rounded w-full" />
          <div className="bg-gray-200 dark:bg-zinc-800 h-4 rounded w-full" />
          <div className="bg-gray-200 dark:bg-zinc-800 h-4 rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 text-center space-y-4" id="article_detail_not_found">
        <p className="text-gray-400 dark:text-zinc-500 text-sm">{lang === "hi" ? "यह लेख उपलब्ध नहीं है या हटा दिया गया है।" : "This article is unavailable or has been removed."}</p>
        <button
          onClick={() => onNavigate("home")}
          className="px-4 py-2 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700 transition"
        >
          {t.backButton}
        </button>
      </div>
    );
  }

  // Get reactive translation for the main article
  const translatedArticle = translateArticle(article, lang);

  return (
    <article className="max-w-3xl mx-auto py-6 sm:py-9 px-4 font-sans space-y-7" id={`article_viewer_${article.id}`}>
      {/* 1. Back button & Category Header */}
      <div className="flex justify-between items-center select-none">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-1.5 text-xs font-extrabold text-gray-500 hover:text-red-600 transition cursor-pointer"
          id="btn_back_to_home"
        >
          <ChevronLeft className="w-4 h-4" />
          {t.backButton}
        </button>
        <span className="px-3 py-1 bg-red-50 text-red-600 dark:bg-zinc-900 dark:text-red-400 text-xs font-black rounded-lg uppercase tracking-wider">
          {translatedArticle.category}
        </span>
      </div>

      {/* 2. Structured SEO News Title Block */}
      <header className="space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-[29px] font-extrabold text-gray-900 dark:text-white leading-snug tracking-tight">
          {translatedArticle.title}
        </h1>

        <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">
          {translatedArticle.summary}
        </p>

        {/* Author / Date Signature section */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-gray-100 dark:border-zinc-800 text-xs text-gray-500 dark:text-zinc-400">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-red-600 text-white text-xs font-extrabold flex items-center justify-center select-none">
              {translatedArticle.author.slice(0, 2)}
            </div>
            <div>
              <p className="font-bold text-gray-800 dark:text-zinc-200 leading-tight">{translatedArticle.author}</p>
              <p className="text-[11px] leading-tight mt-0.5 text-gray-400">{t.authorSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-sans">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {formatHindiDate(article.createdAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              {article.views} {t.viewsUnit}
            </span>
          </div>
        </div>
      </header>

      {/* 3. Social Share Strip */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850/50 rounded-xl p-3 sm:px-5 flex justify-between items-center gap-4 shadow-xs select-none">
        <span className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
          <Share2 className="w-3.5 h-3.5" />
          {t.shareTitle}
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={handleShareWhatsApp}
            className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white hover:text-emerald-50 rounded-lg text-xs font-bold transition cursor-pointer select-none"
            title="WhatsApp पर साझा करें"
            id="share_whatsapp_btn"
          >
            <Smartphone className="w-3.5 h-3.5" />
            {t.whatsappShareBtn}
          </button>
          <button
            onClick={() => handleShareSocial("fb")}
            className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center font-bold font-mono text-xs cursor-pointer select-none"
            title="Facebook पर साझा करें"
            id="share_fb_btn"
          >
            FB
          </button>
          <button
            onClick={() => handleShareSocial("tw")}
            className="w-8 h-8 rounded-lg bg-zinc-950 hover:bg-zinc-900 text-white dark:bg-zinc-855 flex items-center justify-center font-bold font-mono text-xs cursor-pointer select-none"
            title="X (Twitter) पर साझा करें"
            id="share_tw_btn"
          >
            X
          </button>
          <button
            onClick={handleCopyLink}
            className="p-2 rounded-lg bg-gray-50 border border-gray-200 dark:bg-zinc-850 dark:border-zinc-800 text-gray-500 hover:text-red-600 transition flex items-center justify-center cursor-pointer"
            title={t.copyLinkTooltip}
            id="copy_link_btn"
          >
            {linkCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* 4. Large Hero Image Aspect */}
      <div className="rounded-2xl overflow-hidden h-[240px] sm:h-[380px] shadow-sm relative group border border-gray-100 dark:border-zinc-800 select-none">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-101 transition duration-500"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Caption bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/70 py-2.5 px-4 text-[11px] text-gray-300 leading-normal select-none">
          {t.photoSource}
        </div>
      </div>

      {/* 5. Editorial Content Text Container */}
      <div 
        className="text-gray-800 dark:text-zinc-200 text-[16px] sm:text-[17px] leading-[1.8] space-y-6 text-justify select-text focus:outline-none"
        id="news_body_text_content"
      >
        {/* Render paragraphs cleanly */}
        {translatedArticle.content.split("\n\n").map((para, idx) => (
          <p key={idx} className="whitespace-pre-wrap font-sans">
            {para}
          </p>
        ))}
      </div>

      {/* 6. Dynamic Related News footer strip */}
      {relatedArticles.length > 0 && (
        <div className="pt-8 border-t border-gray-100 dark:border-zinc-800 space-y-4 select-none">
          <h3 className="text-base font-extrabold text-gray-950 dark:text-white flex items-center gap-1.5 uppercase font-sans">
            <Flame className="w-4 h-4 text-red-600" />
            {t.relatedNews}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedArticles.map((rel) => {
              const transRel = translateArticle(rel, lang);
              return (
                <div
                  key={rel.id}
                  onClick={() => onNavigate("article", { slug: rel.slug })}
                  className="group cursor-pointer bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-850 p-3.5 rounded-xl space-y-2 hover:shadow-xs transition"
                >
                  <div className="relative h-24 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="text-[12.5px] font-bold text-gray-800 dark:text-zinc-200 leading-snug line-clamp-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {transRel.title}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. Interactive Human Comments Block */}
      <div className="pt-8 border-t border-gray-100 dark:border-zinc-850/60 space-y-7 animate-fade-in font-sans" id="comment_board_section">
        <h3 className="text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-red-600" />
          {t.readersOpinion} ({comments.length})
        </h3>

        {/* Comment input form */}
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-150/40 dark:border-zinc-850/60 p-5 shadow-xs">
          <h4 className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-4">{t.writeOpinion}</h4>
          
          {commentSuccess && (
            <div className="mb-4 text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-400 rounded-lg p-2.5 text-center">
              {t.opinionSuccess}
            </div>
          )}

          <form onSubmit={handleCommentSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 mb-1.5 uppercase">{t.yourName}</label>
                <input
                  type="text"
                  required
                  placeholder={t.nameExample}
                  className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  id="comment_input_name"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 dark:text-zinc-500 mb-1.5 uppercase">{t.yourOpinion}</label>
                <textarea
                  rows={3}
                  required
                  placeholder={t.opinionPlaceholder}
                  className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  id="comment_input_text"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#0b0f19] hover:bg-zinc-800 text-white dark:bg-red-600 dark:hover:bg-red-700 font-bold py-2 px-4.5 rounded-lg text-xs tracking-wide transition flex items-center gap-1.5 cursor-pointer"
              id="comment_submit_btn"
            >
              <Send className="w-3.5 h-3.5" />
              {t.addOpinionBtn}
            </button>
          </form>
        </div>

        {/* Existing Comments List */}
        <div className="space-y-4.5">
          {comments.length === 0 ? (
            <p className="text-gray-400 dark:text-zinc-500 text-xs italic text-center py-4 bg-gray-50 dark:bg-zinc-900/40 rounded-lg border border-dashed border-gray-200 dark:border-zinc-800">
              {t.noComments}
            </p>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="bg-gray-50 dark:bg-zinc-900/50 rounded-xl p-4 border border-gray-150/40 dark:border-gray-850/30 font-sans"
              >
                <div className="flex justify-between items-center mb-2 text-xs select-none">
                  <span className="font-bold text-gray-800 dark:text-zinc-200 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block" />
                    {comment.name}
                  </span>
                  <span className="text-[10px] text-gray-400 dark:text-zinc-500">
                    {formatHindiDate(comment.createdAt).split("|")[0]}
                  </span>
                </div>
                <p className="text-xs text-gray-650 dark:text-zinc-300 leading-relaxed text-justify">
                  {comment.text}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </article>
  );
}
