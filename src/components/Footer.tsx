import { Newspaper, Mail, Phone, MapPin, Shield, BookOpen, User } from "lucide-react";
import { translations } from "../utils/translations";

interface FooterProps {
  onNavigate: (page: string, params?: Record<string, any>) => void;
  lang: "hi" | "en";
}

export default function Footer({ onNavigate, lang }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const t = translations[lang];

  return (
    <footer className="bg-brand-black-rich text-gray-400 font-sans border-t-4 border-red-600 transition-colors">
      {/* Top detailed grid */}
      <div className="max-w-7xl mx-auto py-11 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Column 1: About the portal */}
        <div className="space-y-4">
          <div className="flex items-center gap-2" onClick={() => onNavigate("home")}>
            <div className="text-center leading-[1.1] cursor-pointer">
              <span className="text-emerald-500 font-extrabold text-lg select-none">अबुआ</span>
              <span className="bg-red-600 text-white font-extrabold text-sm px-1.5 py-0.5 rounded ml-1 tracking-wider leading-none">हक NEWS</span>
            </div>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed text-justify">
            {t.aboutDesc}
          </p>
          <div className="flex items-center gap-2.5 pt-2">
            {/* Social linkages placeholders */}
            <span className="w-8 h-8 rounded bg-zinc-800 text-white text-xs font-bold font-mono flex items-center justify-center hover:bg-red-600 cursor-pointer transition select-none">FB</span>
            <span className="w-8 h-8 rounded bg-zinc-800 text-white text-xs font-bold font-mono flex items-center justify-center hover:bg-black cursor-pointer transition select-none">TW</span>
            <span className="w-8 h-8 rounded bg-zinc-800 text-white text-xs font-bold font-mono flex items-center justify-center hover:bg-emerald-600 cursor-pointer transition select-none">WA</span>
            <span className="w-8 h-8 rounded bg-zinc-800 text-white text-xs font-bold font-mono flex items-center justify-center hover:bg-red-500 cursor-pointer transition select-none">YT</span>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white tracking-wider uppercase border-l-2 border-red-600 pl-2">
            {t.categoriesLabel}
          </h4>
          <ul className="space-y-2 text-xs">
            {["Jharkhand", "India", "Politics", "Sports", "Entertainment", "Technology"].map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => onNavigate("category", { category: cat })}
                  className="hover:text-red-500 transition-colors text-left py-0.5 cursor-pointer flex items-center gap-1.5"
                >
                  <Newspaper className="w-3.5 h-3.5 text-zinc-600" />
                  {cat === "Jharkhand" && (lang === "hi" ? "झारखंड न्यूज़ (Jharkhand)" : "Jharkhand News")}
                  {cat === "India" && (lang === "hi" ? "राष्ट्रीय न्यूज़ (India)" : "National News")}
                  {cat === "Politics" && (lang === "hi" ? "राजनीति समाचार (Politics)" : "Politics News")}
                  {cat === "Sports" && (lang === "hi" ? "खेल जगत (Sports)" : "Sports News")}
                  {cat === "Entertainment" && (lang === "hi" ? "मनोरंजन (Entertainment)" : "Entertainment News")}
                  {cat === "Technology" && (lang === "hi" ? "टेक ज्ञान (Technology)" : "Tech News")}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Policy, editorial & copyright links */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white tracking-wider uppercase border-l-2 border-red-600 pl-2">
            {t.guidelinesLabel}
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate("about")} className="hover:text-red-500 transition text-left py-0.5 cursor-pointer flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-zinc-600" />
                {lang === "hi" ? "हमारे बारे में (About Us)" : "About Us"}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("contact")} className="hover:text-red-500 transition text-left py-0.5 cursor-pointer flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-zinc-600" />
                {lang === "hi" ? "संपर्क सूत्र (Contact Us)" : "Contact Us"}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("privacy")} className="hover:text-red-500 transition text-left py-0.5 cursor-pointer flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-zinc-600" />
                {t.privacyPolicy}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("admin-login")} className="hover:text-red-500 transition text-left py-0.5 text-red-400 font-bold cursor-pointer flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-red-500" />
                {t.editorLogin}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact/Address Details */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-white tracking-wider uppercase border-l-2 border-red-600 pl-2">
            {t.officeHQTitle}
          </h4>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{t.officeHQAddr}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-red-600 shrink-0" />
              <span>contact@abuahaknews.com</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-red-600 shrink-0" />
              <span>+91 651-XXXX-XXX / +91 XXXXX XXXXX</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar containing standard licensing info */}
      <div className="bg-zinc-950 text-gray-500 text-xs py-5 px-4 text-center transition-colors border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-[11px] leading-relaxed">
            {t.footerRights}
          </span>
          <span className="text-[10px] bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full text-gray-400">
            {t.footerSlogan}
          </span>
        </div>
      </div>
    </footer>
  );
}
