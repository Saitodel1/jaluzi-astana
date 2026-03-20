"use client";
import { useLang } from "@/lib/lang";
import { Phone, Instagram, Clock, MapPin } from "lucide-react";

export default function Footer() {
  const { t } = useLang();
  const links = [
    { href:"#услуги", label:t("nav.services") },
    { href:"#галерея", label:t("nav.works") },
    { href:"#отзывы", label:t("nav.reviews") },
    { href:"#контакты", label:t("nav.contacts") },
  ];
  return (
    <footer className="bg-green-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div>
          <div className="text-xl md:text-2xl font-black mb-1">Жалюзи<span className="text-gold-500">·</span>Астана</div>
          <div className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3">Ролл-шторы · Откосы · Окна</div>
          <p className="text-sm text-white/60 font-semibold leading-relaxed">Производство и установка ролл-штор, жалюзи, маскитных сеток и откосов в Астане. Работаем с 2019 года.</p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-white/40 mb-3">Навигация</p>
          <ul className="grid grid-cols-2 md:grid-cols-1 gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-white/70 font-semibold hover:text-gold-500 transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-white/40 mb-3">Контакты</p>
          <div className="flex flex-col gap-2.5">
            <a href="tel:+77076090081" className="flex items-center gap-2 text-sm font-bold text-white hover:text-gold-500 transition-colors"><Phone size={13} />+7 707 609-00-81</a>
            <a href="tel:+77016090083" className="flex items-center gap-2 text-sm font-bold text-white hover:text-gold-500 transition-colors"><Phone size={13} />+7 701 609-00-83</a>
            <a href="https://instagram.com/jaluzi_astana" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-bold text-white hover:text-gold-500 transition-colors"><Instagram size={13} />@jaluzi_astana</a>
            <span className="flex items-center gap-2 text-sm font-semibold text-white/60"><Clock size={13} />{t("footer.schedule")}</span>
            <span className="flex items-center gap-2 text-sm font-semibold text-white/60"><MapPin size={13} />{t("top.city")}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-white/40 font-semibold">
          <span>{t("footer.copy")}</span>
          <span>jaluzi_astana</span>
        </div>
      </div>
    </footer>
  );
}
