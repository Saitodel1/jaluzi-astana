"use client";
import { useLang } from "@/lib/lang";
import { RollReveal, BlindCard } from "./Animations";

const SERVICES = [
  {
    key: "s1", oldPrice: "6 500", price: "4 900", badge: "hot",
    img: "/images/s1-roll.jpg",
  },
  {
    key: "s2", oldPrice: "10 000", price: "8 500", badge: null,
    img: "/images/s2-blackout.jpg",
  },
  {
    key: "s3", oldPrice: "11 000", price: "8 900", badge: "new",
    img: "/images/s3-daynight.jpg",
  },
  {
    key: "s4", oldPrice: "5 500", price: "4 000", badge: "hot",
    img: "/images/s4-vertical.jpg",
  },
  {
    key: "s5", oldPrice: "14 000", price: "11 000", badge: null,
    img: "/images/s5-horizontal.jpg",
  },
  {
    key: "s6", oldPrice: "6 000", price: "4 500", badge: null,
    img: "/images/s6-vertical2.jpg",
  },
];

export default function Services() {
  const { t } = useLang();
  return (
    <RollReveal>
      <section id="услуги" className="py-10 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-6 md:mb-8">
            <span className="inline-block bg-gold-500 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded mb-2">{t("sec.services")}</span>
            <h2 className="text-2xl md:text-3xl font-black text-green-900">{t("sec.services")}</h2>
            <p className="text-gray-500 font-semibold mt-1 text-sm">{t("sec.services_sub")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {SERVICES.map((svc) => (
              <BlindCard key={svc.key} className="bg-white border-2 border-gray-100 rounded-xl overflow-hidden hover:border-green-700 hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
                <div className="relative h-40 md:h-44 bg-gray-100 overflow-hidden">
                  <img src={svc.img} alt={t(`services.${svc.key}`)} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  {svc.badge==="hot" && <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">{t("services.hot")}</span>}
                  {svc.badge==="new" && <span className="absolute top-2 left-2 bg-green-700 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">{t("services.new")}</span>}
                </div>
                <div className="p-3 md:p-4">
                  <h3 className="text-sm md:text-base font-black text-green-900 mb-1">{t(`services.${svc.key}`)}</h3>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed mb-3 line-clamp-2">{t(`services.${svc.key}d`)}</p>
                  <div className="flex items-baseline gap-2 mb-3 flex-wrap">
                    <span className="text-xs text-gray-400 line-through font-semibold">{t("services.from")} {svc.oldPrice} {t("services.unit")}</span>
                    <span className="text-lg md:text-xl font-black text-gold-500">{t("services.from")} {svc.price}</span>
                    <span className="text-xs text-gray-500 font-semibold">{t("services.unit")}</span>
                  </div>
                  <a href="#контакты" className="block text-center bg-green-900 hover:bg-green-700 text-white text-xs font-black uppercase tracking-wider py-2.5 rounded-lg transition-colors">{t("services.order")}</a>
                </div>
              </BlindCard>
            ))}
          </div>
        </div>
      </section>
    </RollReveal>
  );
}
