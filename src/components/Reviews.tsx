"use client";
import { useLang } from "@/lib/lang";
import { Star } from "lucide-react";

const REVIEWS = [
  { name:"Айгерим М.", loc:"ЖК Зелёный квартал", text:"Заказала ролл-шторы блэкаут в спальню. Приехали быстро, установили чисто. Теперь сплю отлично! Скидку за отзыв тоже дали.", avatar:"А" },
  { name:"Дмитрий К.", loc:"Левый берег", text:"Поменяли откосы на всех окнах в квартире. Работали аккуратно, всё убрали. Цены адекватные, без накруток. Рекомендую!", avatar:"Д" },
  { name:"Малика Б.", loc:"Нурсат", text:"Установили жалюзи в детскую и гостиную. Мастер всё объяснил и помог с выбором цвета. Ребёнок в восторге!", avatar:"М" },
  { name:"Серик А.", loc:"Есиль район", text:"Офис обшили вертикальными жалюзи. Работали быстро, не мешали рабочему процессу. Качество отличное.", avatar:"С" },
];

export default function Reviews() {
  const { t } = useLang();
  return (
    <section id="отзывы" className="py-10 md:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6 md:mb-8">
          <span className="inline-block bg-gold-500 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded mb-2">{t("reviews.title")}</span>
          <h2 className="text-2xl md:text-3xl font-black text-green-900">{t("reviews.title")}</h2>
          <p className="text-gray-500 font-semibold mt-1 text-sm">{t("reviews.sub")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REVIEWS.map((r, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_,s) => <Star key={s} size={13} className="fill-gold-500 text-gold-500" />)}
              </div>
              <p className="text-sm text-gray-700 font-semibold leading-relaxed mb-3 italic">"{r.text}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-green-900 text-white text-xs font-black flex items-center justify-center flex-shrink-0">{r.avatar}</div>
                <div>
                  <p className="text-sm font-black text-green-900 leading-tight">{r.name}</p>
                  <p className="text-xs text-gray-400 font-semibold">{r.loc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
