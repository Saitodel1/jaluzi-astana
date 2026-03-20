"use client";
import { useLang } from "@/lib/lang";
import { Trophy, Zap, ShieldCheck, Clock } from "lucide-react";
import { useCounter, RollReveal } from "./Animations";

function CountCard({
  icon,
  target,
  suffix = "",
  title,
  desc,
}: {
  icon: React.ReactNode;
  target: number;
  suffix?: string;
  title: string;
  desc: string;
}) {
  const { count, ref } = useCounter(target);

  return (
    <div ref={ref} className="rounded-xl border border-white/10 bg-white/8 p-4 text-center transition-colors hover:bg-white/12 md:p-6">
      <div className="mb-3 flex justify-center text-gold-500">{icon}</div>
      <div className="mb-1 break-words text-2xl font-black leading-tight text-gold-500 sm:text-3xl md:text-4xl">
        {count}
        {suffix}
      </div>
      <div className="mb-1 text-sm font-black text-white">{title}</div>
      <div className="text-xs font-semibold leading-relaxed text-white/55">{desc}</div>
    </div>
  );
}

export default function Advantages() {
  const { t } = useLang();

  return (
    <RollReveal>
      <section id="преимущества" className="bg-green-950 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 md:mb-10">
            <span className="mb-2 inline-block rounded bg-gold-500 px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
              {t("adv.title")}
            </span>
            <h2 className="text-2xl font-black text-white md:text-3xl">{t("adv.title")}</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 xl:grid-cols-4">
            <CountCard icon={<Trophy size={32} />} target={500} suffix="+" title={t("adv.1t")} desc={t("adv.1d")} />
            <CountCard icon={<Zap size={32} />} target={1} suffix=" день" title={t("adv.2t")} desc={t("adv.2d")} />
            <CountCard icon={<ShieldCheck size={32} />} target={1} suffix=" год" title={t("adv.3t")} desc={t("adv.3d")} />
            <CountCard icon={<Clock size={32} />} target={5} suffix=" лет" title={t("adv.4t")} desc={t("adv.4d")} />
          </div>
        </div>
      </section>
    </RollReveal>
  );
}
