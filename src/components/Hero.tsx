"use client";
import { useLang } from "@/lib/lang";
import LeadForm from "./LeadForm";
import { CheckCircle2 } from "lucide-react";
import { JalousieReveal } from "./Animations";

export default function Hero() {
  const { t } = useLang();
  const checks = [
    { label: t("hero.check1"), bold: t("hero.check1b") },
    { label: t("hero.check2"), bold: t("hero.check2b") },
    { label: t("hero.check3"), bold: t("hero.check3b") },
    { label: t("hero.check4"), bold: "" },
    { label: t("hero.check5"), bold: "" },
  ];

  return (
    <JalousieReveal>
      <section className="relative overflow-hidden bg-green-950">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 60px),repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 60px)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 py-8 md:py-12 lg:grid-cols-2 lg:gap-10">
          <div className="text-white">
            <span className="mb-4 inline-block rounded bg-gold-500 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-white">
              {t("hero.badge")}
            </span>
            <h1 className="mb-5 max-w-xl text-2xl font-black leading-tight sm:text-3xl md:text-4xl xl:text-5xl">
              {t("hero.title1")}
              <br />
              <span className="text-gold-500">{t("hero.title2")}</span>
              <br />
              {t("hero.title3")}
            </h1>

            <ul className="mb-6 flex max-w-2xl flex-col gap-2.5">
              {checks.map((c, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm font-semibold">
                  <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-gold-500" />
                  <span>
                    {c.label} {c.bold && <strong className="font-black text-gold-500">{c.bold}</strong>}
                  </span>
                </li>
              ))}
            </ul>

            <div className="grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              {[{ name: "Ролл-шторы", old: "6 500", price: "4 900" }, { name: "Жалюзи", old: "5 500", price: "4 000" }].map((p) => (
                <div key={p.name} className="rounded-xl border border-white/20 bg-white/10 p-3 md:p-4">
                  <p className="mb-1 text-[10px] font-black uppercase tracking-wider text-white/60">{p.name}</p>
                  <p className="text-xs font-semibold text-white/40 line-through">от {p.old} тг/кв.м.</p>
                  <p className="text-xl font-black leading-tight text-gold-500 md:text-2xl">от {p.price}</p>
                  <p className="mt-0.5 text-[10px] font-semibold text-white/50">тг/кв.м.</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl rounded-2xl bg-white p-4 shadow-2xl md:p-6 lg:mx-0 lg:max-w-none">
            <h2 className="mb-1 text-lg font-black text-green-900 md:text-xl">{t("form.title")}</h2>
            <p className="mb-4 text-xs font-semibold text-gray-500 md:text-sm">{t("form.sub")}</p>
            <LeadForm />
          </div>
        </div>
      </section>
    </JalousieReveal>
  );
}
