import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/lib/lang";

export const metadata: Metadata = {
  title: "Жалюзи и Ролл-шторы в Астане | Установка от 1 дня | jaluzi_astana",
  description: "Ролл-шторы, жалюзи, маскитные сетки, пластиковые откосы в Астане. Замер и монтаж бесплатно. Установка от 1 дня. Звоните: +7 707 609-00-81",
  keywords: "жалюзи астана, ролл шторы астана, маскитные сетки астана, откосы астана",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
