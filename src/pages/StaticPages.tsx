import React, { useState } from "react";
import { Send, MapPin, Mail, Phone, Calendar, Shield, Users, Award, BookOpen } from "lucide-react";
import { translations } from "../utils/translations";

interface StaticPagesProps {
  pageType: "about" | "contact" | "privacy";
  onNavigate: (page: string, params?: Record<string, any>) => void;
  lang: "hi" | "en";
}

export default function StaticPages({ pageType, onNavigate, lang }: StaticPagesProps) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "", category: "feedback" });
  const [submitted, setSubmitted] = useState(false);

  const t = translations[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
      // Clear
      setFormData({ name: "", email: "", phone: "", message: "", category: "feedback" });
      setTimeout(() => setSubmitted(false), 8000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 sm:py-12 px-4 font-sans" id="static_page_container">
      {/* 1. ABOUT US PAGE */}
      {pageType === "about" && (
        <div className="space-y-8 animate-fade-in text-gray-800 dark:text-zinc-200">
          {/* Hero segment */}
          <div className="text-center space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {lang === "hi" ? (
                <>हमारे बारे में (<span className="text-red-600">अबुआ हक NEWS</span>)</>
              ) : (
                <>About Us (<span className="text-red-600">Abua Hak NEWS</span>)</>
              )}
            </h1>
            <p className="text-gray-500 dark:text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              {t.aboutPageSubtitle}
            </p>
            <div className="w-16 h-1 bg-red-600 mx-auto rounded" />
          </div>

          <div className="relative rounded-xl overflow-hidden shadow-inner h-[280px]">
            <img 
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop" 
              alt="News Headline Hub"
              className="w-full h-full object-cover filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <p className="text-white text-lg font-bold">"{t.aboutPageVibe}"</p>
            </div>
          </div>

          {/* Core Story */}
          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 p-6 sm:p-8 space-y-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-red-600" />
              {t.aboutStoryTitle}
            </h2>
            <div className="text-sm leading-relaxed text-gray-600 dark:text-zinc-300 space-y-4">
              <p dangerouslySetInnerHTML={{ __html: t.aboutStoryPara1 }} />
              <p>{t.aboutStoryPara2}</p>
              <p>{t.aboutStoryPara3}</p>
            </div>
          </div>

          {/* Three pillars bento style */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-xl text-center space-y-2 shadow-sm text-gray-600 dark:text-zinc-300">
              <Users className="w-8 h-8 text-red-600 mx-auto" />
              <h3 className="font-bold text-gray-800 dark:text-zinc-100">{t.pillar1Title}</h3>
              <p className="text-xs">{t.pillar1Desc}</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-xl text-center space-y-2 shadow-sm text-gray-600 dark:text-zinc-300">
              <Award className="w-8 h-8 text-emerald-600 mx-auto" />
              <h3 className="font-bold text-gray-800 dark:text-zinc-100">{t.pillar2Title}</h3>
              <p className="text-xs">{t.pillar2Desc}</p>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-xl text-center space-y-2 shadow-sm text-gray-600 dark:text-zinc-300">
              <Calendar className="w-8 h-8 text-sky-600 mx-auto" />
              <h3 className="font-bold text-gray-800 dark:text-zinc-100">{t.pillar3Title}</h3>
              <p className="text-xs">{t.pillar3Desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* 2. CONTACT US PAGE */}
      {pageType === "contact" && (
        <div className="space-y-8 animate-fade-in text-gray-800 dark:text-zinc-200">
          <div className="text-center space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {lang === "hi" ? (
                <>हमसे <span className="text-red-600">संपर्क</span> करें</>
              ) : (
                <>Contact <span className="text-red-600">Us</span></>
              )}
            </h1>
            <p className="text-gray-500 dark:text-zinc-400 max-w-xl mx-auto text-sm">
              {t.contactPageSubtitle}
            </p>
            <div className="w-16 h-1 bg-red-600 mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm text-center">
              <MapPin className="w-6 h-6 text-red-600 mx-auto mb-2" />
              <h4 className="font-bold text-sm text-gray-800 dark:text-zinc-100 mb-1">{t.contactOfficeTitle}</h4>
              <p className="text-xs text-gray-500 dark:text-zinc-400 leading-relaxed">
                {t.contactOfficeVal}
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm text-center">
              <Mail className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
              <h4 className="font-bold text-sm text-gray-800 dark:text-zinc-100 mb-1">{t.contactEmailTitle}</h4>
              <p className="text-xs text-gray-500 dark:text-zinc-400">
                {t.contactEmailVal}<br/>editor@abuahaknews.com
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm text-center">
              <Phone className="w-6 h-6 text-sky-600 mx-auto mb-2" />
              <h4 className="font-bold text-sm text-gray-800 dark:text-zinc-100 mb-1">{t.contactPhoneTitle}</h4>
              <p className="text-xs text-gray-500 dark:text-zinc-400">
                {t.contactPhoneVal}<br/>+91 9431X-XXXXX
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 shadow-sm p-6 sm:p-8">
            <h3 className="text-lg font-bold text-gray-800 dark:text-zinc-100 mb-6 border-b border-gray-100 dark:border-zinc-800 pb-3">
              {t.contactFormTitle}
            </h3>

            {submitted ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-400 text-emerald-700 dark:text-emerald-400 p-6 rounded-lg text-center space-y-2 animate-pulse">
                <h4 className="font-bold text-base">{t.contactFormSuccess}</h4>
                <p className="text-xs">{t.contactFormSuccessDesc}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1.5 uppercase">{t.contactFormName}</label>
                    <input 
                      type="text" 
                      required
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      id="contact_form_name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1.5 uppercase">{t.contactFormEmail}</label>
                    <input 
                      type="email" 
                      required
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      id="contact_form_email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1.5 uppercase">{t.contactFormPhone}</label>
                    <input 
                      type="tel" 
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      id="contact_form_phone"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1.5 uppercase">{t.contactFormCategory}</label>
                    <select 
                      className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      id="contact_form_category"
                    >
                      <option value="feedback">{t.contactFormOpt1}</option>
                      <option value="news_tip">{t.contactFormOpt2}</option>
                      <option value="ads">{t.contactFormOpt3}</option>
                      <option value="report_error">{t.contactFormOpt4}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 dark:text-zinc-400 mb-1.5 uppercase">{t.contactFormMessage}</label>
                  <textarea 
                    rows={5}
                    required
                    placeholder={t.contactFormMessagePlaceholder}
                    className="w-full text-xs p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-red-600"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    id="contact_form_message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4.5 rounded-lg text-xs transition uppercase tracking-wider flex items-center justify-center gap-2 shadow cursor-pointer active:scale-[0.99]"
                  id="contact_form_submit"
                >
                  <Send className="w-4 h-4" />
                  {t.contactFormSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 3. PRIVACY POLICY PAGE */}
      {pageType === "privacy" && (
        <div className="space-y-8 animate-fade-in text-gray-600 dark:text-zinc-300">
          <div className="text-center space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.privacyPageTitle}
            </h1>
            <p className="text-gray-500 dark:text-zinc-400 text-xs">
              {t.privacyPageSubtitle}
            </p>
            <div className="w-16 h-1 bg-red-600 mx-auto rounded" />
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 p-6 sm:p-8 space-y-5 shadow-sm text-sm leading-relaxed">
            <h2 className="text-lg font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-2.5">
              <Shield className="w-5 h-5 text-red-600" />
              {t.privacySec1Title}
            </h2>
            <p>{t.privacySec1Para1}</p>
            <p>{t.privacySec1Para2}</p>

            <h2 className="text-lg font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-2.5 pt-4">
              <Users className="w-5 h-5 text-emerald-600" />
              {t.privacySec2Title}
            </h2>
            <p>{t.privacySec2Para}</p>

            <h2 className="text-lg font-bold text-gray-800 dark:text-zinc-100 flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-2.5 pt-4">
              <Shield className="w-5 h-5 text-sky-600" />
              {t.privacySec3Title}
            </h2>
            <p>{t.privacySec3Para}</p>
          </div>
        </div>
      )}
    </div>
  );
}
