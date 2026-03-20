"use client";
import { useLang } from "@/lib/lang";
import { MapPin, Clock, Instagram } from "lucide-react";

export default function TopBar() {
  const { t, lang, setLang } = useLang();

  return (
    <div className="bg-green-950 text-xs font-semibold text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start sm:gap-4">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-green-400"></span>
            <Clock size={12} />
            {t("top.schedule")}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={12} />
            {t("top.city")}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end sm:gap-4">
          <a
            href="https://instagram.com/jaluzi_astana"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 transition-colors hover:text-gold-500 sm:flex"
          >
            <Instagram size={12} />
            @jaluzi_astana
          </a>
          <div className="flex items-center overflow-hidden rounded border border-white/20">
            <button
              onClick={() => setLang("ru")}
              className={`px-2 py-0.5 text-xs transition-colors ${lang === "ru" ? "bg-gold-500 text-white" : "hover:bg-white/10"}`}
            >
              РУ
            </button>
            <button
              onClick={() => setLang("kz")}
              className={`px-2 py-0.5 text-xs transition-colors ${lang === "kz" ? "bg-gold-500 text-white" : "hover:bg-white/10"}`}
            >
              ҚАЗ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
