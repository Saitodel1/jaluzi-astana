"use client";
import { useLang } from "@/lib/lang";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#услуги", label: t("nav.services") },
    { href: "#галерея", label: t("nav.works") },
    { href: "#отзывы", label: t("nav.reviews") },
    { href: "#контакты", label: t("nav.contacts") },
  ];
  return (
    <nav className="bg-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <a href="#" className="flex flex-col leading-tight flex-shrink-0">
          <span className="text-xl font-black text-green-900">Жалюзи<span className="text-gold-500">·</span>Астана</span>
          <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase hidden sm:block">Ролл-шторы · Откосы · Окна</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-6 list-none">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-bold text-gray-800 hover:text-green-700 transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex flex-col items-end">
            <a href="tel:+77076090081" className="text-base font-black text-green-900 hover:text-green-700 transition-colors flex items-center gap-1">
              <Phone size={14} />+7 707 609-00-81
            </a>
            <span className="text-[10px] text-gray-400 font-semibold">Звонок бесплатно</span>
          </div>
          <a href="https://wa.me/77076090081" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-black px-3 py-2 rounded-lg transition-colors">
            <MessageCircle size={14} />WA
          </a>
          <div className="flex items-center border border-gray-200 rounded overflow-hidden text-xs font-bold">
            <button onClick={() => setLang("ru")} className={`px-2 py-1 transition-colors ${lang==="ru"?"bg-gold-500 text-white":"text-gray-500 hover:bg-gray-50"}`}>РУ</button>
            <button onClick={() => setLang("kz")} className={`px-2 py-1 transition-colors ${lang==="kz"?"bg-gold-500 text-white":"text-gray-500 hover:bg-gray-50"}`}>ҚАЗ</button>
          </div>
        </div>

        {/* Mobile right */}
        <div className="flex md:hidden items-center gap-2">
          <a href="tel:+77076090081" className="flex items-center gap-1 text-green-900 font-black text-sm">
            <Phone size={16} />
          </a>
          <a href="https://wa.me/77076090081" target="_blank" rel="noopener noreferrer"
            className="flex items-center bg-green-600 text-white p-2 rounded-lg">
            <MessageCircle size={16} />
          </a>
          <button onClick={() => setOpen(!open)} className="p-2 text-green-900">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-sm font-bold text-gray-800 hover:text-green-700 py-2 border-b border-gray-50">
              {l.label}
            </a>
          ))}
          <a href="tel:+77076090081" className="text-base font-black text-green-900 flex items-center gap-2 py-2">
            <Phone size={16} />+7 707 609-00-81
          </a>
          <a href="tel:+77016090083" className="text-base font-black text-green-900 flex items-center gap-2 py-1">
            <Phone size={16} />+7 701 609-00-83
          </a>
          <div className="flex gap-2 mt-1">
            <button onClick={() => setLang("ru")} className={`flex-1 py-2 text-xs font-bold rounded ${lang==="ru"?"bg-gold-500 text-white":"bg-gray-100 text-gray-600"}`}>РУ</button>
            <button onClick={() => setLang("kz")} className={`flex-1 py-2 text-xs font-bold rounded ${lang==="kz"?"bg-gold-500 text-white":"bg-gray-100 text-gray-600"}`}>ҚАЗ</button>
          </div>
          <a href="#контакты" onClick={() => setOpen(false)}
            className="w-full text-center bg-gold-500 hover:bg-gold-600 text-white font-black text-sm py-3 rounded-lg mt-1">
            {t("nav.free_measure")}
          </a>
        </div>
      )}
    </nav>
  );
}
