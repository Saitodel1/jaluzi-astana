"use client";
import { useLang } from "@/lib/lang";
import { Instagram } from "lucide-react";
import { RollReveal } from "./Animations";

const PHOTOS = [
  { src: "/images/gallery-main.jpg", label: "Ролл-шторы блэкаут", big: true },
  { src: "/images/s4-vertical.jpg", label: "Жалюзи вертикальные" },
  { src: "/images/s6-vertical2.jpg", label: "Откосы ПВХ" },
  { src: "/images/s3-daynight.jpg", label: "День-Ночь" },
  { src: "/images/s5-horizontal.jpg", label: "Горизонтальные жалюзи" },
];

export default function Gallery() {
  const { t } = useLang();
  return (
    <RollReveal>
      <section id="галерея" className="py-10 md:py-14 bg-green-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6 md:mb-8">
            <div>
              <span className="inline-block bg-gold-500 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded mb-2">{t("gallery.title")}</span>
              <h2 className="text-2xl md:text-3xl font-black text-green-900">{t("gallery.title")}</h2>
              <p className="text-gray-500 font-semibold mt-1 text-sm">{t("gallery.sub")}</p>
            </div>
            <a href="https://instagram.com/jaluzi_astana" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 border-2 border-green-900 text-green-900 hover:bg-green-900 hover:text-white font-black text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5 rounded-lg transition-colors">
              <Instagram size={14} />{t("gallery.insta")}
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {PHOTOS.map((p, i) => (
              <div key={i}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${i===0?"col-span-2 md:col-span-1 md:row-span-2":""}`}
                style={{height: i===0?"240px":"160px"}}>
                <img src={p.src} alt={p.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-2 left-2 bg-green-950/90 text-white text-[10px] font-bold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RollReveal>
  );
}
