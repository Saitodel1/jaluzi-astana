"use client";
import { useLang } from "@/lib/lang";
import LeadForm from "./LeadForm";
import { Phone, MessageCircle, Send, Instagram } from "lucide-react";

export default function Contacts() {
  const { t } = useLang();
  const contacts = [
    { icon:<Phone size={18}/>, label:t("contact.call"), value:"+7 707 609-00-81", href:"tel:+77076090081", color:"bg-green-50", text:"text-green-900" },
    { icon:<Phone size={18}/>, label:t("contact.call"), value:"+7 701 609-00-83", href:"tel:+77016090083", color:"bg-green-50", text:"text-green-900" },
    { icon:<MessageCircle size={18}/>, label:t("contact.wa"), value:"Написать в WhatsApp", href:"https://wa.me/77076090081", color:"bg-green-50", text:"text-green-800" },
    { icon:<Send size={18}/>, label:t("contact.tg"), value:"Написать в Telegram", href:"https://t.me/+77076090081", color:"bg-sky-50", text:"text-sky-800" },
    { icon:<Instagram size={18}/>, label:t("contact.ig"), value:"@jaluzi_astana", href:"https://instagram.com/jaluzi_astana", color:"bg-pink-50", text:"text-pink-800" },
  ];
  return (
    <section id="контакты" className="py-10 md:py-14 bg-green-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6 md:mb-8">
          <span className="inline-block bg-gold-500 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded mb-2">{t("contact.title")}</span>
          <h2 className="text-2xl md:text-3xl font-black text-green-900">{t("contact.title")}</h2>
          <p className="text-gray-500 font-semibold mt-1 text-sm">{t("contact.sub")}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
          <div className="flex flex-col gap-2.5">
            {contacts.map((c, i) => (
              <a key={i} href={c.href} target={c.href.startsWith("http")?"_blank":undefined} rel="noopener noreferrer"
                className={`flex items-center gap-3 ${c.color} border border-gray-200 rounded-xl px-4 py-3 hover:shadow-md hover:translate-x-1 transition-all`}>
                <div className={`${c.text} flex-shrink-0`}>{c.icon}</div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{c.label}</p>
                  <p className={`text-sm md:text-base font-black ${c.text}`}>{c.value}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-4 md:p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg md:text-xl font-black text-green-900 mb-1">{t("form.title")}</h3>
            <p className="text-xs md:text-sm text-gray-500 font-semibold mb-4">{t("form.sub")}</p>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
