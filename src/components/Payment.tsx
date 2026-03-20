"use client";
import { useLang } from "@/lib/lang";
import { Banknote, CreditCard, Smartphone, Building2 } from "lucide-react";

export default function Payment() {
  const { t } = useLang();
  const methods = [
    { icon: <Banknote size={22} />, label: "Наличные", sub: "Удобно и быстро", color: "bg-green-50 border-green-200 text-green-800" },
    { icon: <CreditCard size={22} />, label: "Банковская карта", sub: "Безналичный расчёт", color: "bg-green-50 border-blue-200 text-green-900" },
    { icon: <Smartphone size={22} />, label: "Kaspi Red", sub: "Рассрочка 0%", color: "bg-green-50 border-gold-500/30 text-orange-800" },
    { icon: <Building2 size={22} />, label: "Безналичный", sub: "Для юридических лиц", color: "bg-purple-50 border-purple-200 text-purple-800" },
  ];
  return (
    <section className="py-10 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">{t("pay.title")}</p>
        <div className="flex flex-wrap gap-3">
          {methods.map((m, i) => (
            <div key={i} className={`flex items-center gap-3 border rounded-xl px-4 py-3 ${m.color}`}>
              {m.icon}
              <div>
                <p className="text-sm font-black leading-tight">{m.label}</p>
                <p className="text-xs font-semibold opacity-70">{m.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
