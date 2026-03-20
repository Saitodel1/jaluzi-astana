"use client";
import { MessageCircle, Send } from "lucide-react";

export default function FloatButtons() {
  return (
    <div className="fixed bottom-4 right-3 z-50 flex flex-col gap-2.5 md:bottom-6 md:right-4 md:gap-3">
      <a
        href="https://wa.me/77076090081"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all hover:scale-110 hover:bg-green-600 md:h-14 md:w-14"
        title="WhatsApp"
      >
        <MessageCircle size={22} />
      </a>
      <a
        href="https://t.me/+77076090081"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg transition-all hover:scale-110 hover:bg-sky-600 md:h-14 md:w-14"
        title="Telegram"
      >
        <Send size={20} />
      </a>
    </div>
  );
}
