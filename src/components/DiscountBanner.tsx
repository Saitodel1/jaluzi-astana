"use client";
import { useLang } from "@/lib/lang";
import { Instagram } from "lucide-react";

export default function DiscountBanner() {
  const { t } = useLang();
  return (
    <section className="bg-gold-500 py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="md:col-span-2">
          <span className="inline-block bg-white text-gold-600 text-xs font-black uppercase tracking-wider px-3 py-1 rounded mb-3">{t("disc.badge")}</span>
          <h2 className="text-2xl md:text-4xl font-black text-white mb-2">{t("disc.title")}</h2>
          <p className="text-white/85 font-semibold text-sm leading-relaxed max-w-xl">{t("disc.sub")}</p>
          <a href="https://instagram.com/jaluzi_astana" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 bg-white text-gold-600 font-black text-sm px-5 py-2.5 rounded-lg hover:bg-orange-50 transition-colors">
            <Instagram size={16} />@jaluzi_astana
          </a>
        </div>
        <div className="flex flex-row md:flex-col items-center justify-center gap-2">
          <div className="text-7xl md:text-8xl font-black text-white leading-none">10</div>
          <div className="text-2xl md:text-3xl font-black text-white/80">% скидка</div>
          <div className="text-xs text-white/60 font-bold text-center">за отзыв в Instagram</div>
        </div>
      </div>
    </section>
  );
}
