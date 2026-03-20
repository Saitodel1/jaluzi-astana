"use client";
import { useState } from "react";
import { useLang } from "@/lib/lang";
import { Send, CheckCircle } from "lucide-react";

export default function LeadForm({ dark = false }: { dark?: boolean }) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const services = ["Ролл-шторы", "Ролл-шторы Blackout", "День-Ночь", "Вертикальные жалюзи", "Горизонтальные жалюзи", "Пластиковые откосы", "Москитные сетки", "Подоконники", "Ремонт окон"];

  const inp = `w-full rounded-lg border-2 px-3 py-2.5 text-sm font-semibold outline-none transition-colors ${dark ? "border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:border-gold-500" : "border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:border-green-700"}`;
  const lbl = `mb-1 block text-[10px] font-bold uppercase tracking-wider ${dark ? "text-white/70" : "text-gray-500"}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, service, comment }),
      });
      if (res.ok) setSuccess(true);
      else setError("Ошибка. Позвоните напрямую.");
    } catch {
      setError("Ошибка сети.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
        <CheckCircle size={48} className="text-green-500" />
        <h3 className={`text-lg font-black ${dark ? "text-white" : "text-green-900"}`}>{t("form.success_title")}</h3>
        <p className={`text-sm font-semibold ${dark ? "text-white/70" : "text-gray-500"}`}>{t("form.success_sub")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div>
          <label className={lbl}>{t("form.name")}</label>
          <input className={inp} placeholder="Айгерим" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className={lbl}>{t("form.phone")}</label>
          <input className={inp} placeholder="+7 777..." type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </div>
      </div>
      <div>
        <label className={lbl}>{t("form.service")}</label>
        <select className={inp} value={service} onChange={(e) => setService(e.target.value)}>
          <option value="">— Выбрать —</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={lbl}>{t("form.comment")}</label>
        <textarea
          className={`${inp} min-h-[92px] resize-none`}
          rows={3}
          placeholder="Размеры, тип помещения..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>
      {error && <p className="text-xs font-semibold text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold-500 py-3 text-sm font-black uppercase tracking-wider text-white transition-all hover:-translate-y-0.5 hover:bg-gold-600 disabled:opacity-60"
      >
        <Send size={15} />
        {loading ? "Отправляем..." : t("form.submit")}
      </button>
      <p className={`text-center text-[10px] font-semibold ${dark ? "text-white/50" : "text-gray-400"}`}>{t("form.note")}</p>
      <div className={`flex items-start gap-2 rounded-lg border px-3 py-2 ${dark ? "border-gold-500/30 bg-gold-500/20" : "border-green-200 bg-green-50"}`}>
        <span className="text-base">💳</span>
        <span className={`text-xs font-bold leading-relaxed ${dark ? "text-gold-400" : "text-green-800"}`}>{t("form.kaspi")}</span>
      </div>
    </form>
  );
}
