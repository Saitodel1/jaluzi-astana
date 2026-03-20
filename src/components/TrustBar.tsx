"use client";
import { useLang } from "@/lib/lang";
import { Ruler, Wrench, CreditCard, ShieldCheck } from "lucide-react";

export default function TrustBar() {
  const { t } = useLang();
  const items = [
    { icon: <Ruler size={24} />, title: t("trust.1"), sub: "г. Астана" },
    { icon: <Wrench size={24} />, title: t("trust.2"), sub: "по всему городу" },
    { icon: <CreditCard size={24} />, title: t("trust.3"), sub: t("trust.3s") },
    { icon: <ShieldCheck size={24} />, title: t("trust.4"), sub: "на все работы" },
  ];
  return (
    <div className="bg-white border-b-4 border-gold-500 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2 md:gap-3">
            <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-green-50 flex items-center justify-center text-green-900 flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <p className="text-xs md:text-sm font-black text-green-900 leading-tight">{item.title}</p>
              <p className="text-[10px] md:text-xs text-gray-500 font-semibold">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
