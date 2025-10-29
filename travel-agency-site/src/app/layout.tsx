import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Main from "@/components/Main";
import "./globals.css";

export const metadata: Metadata = {
  title: "Туристическое агентство 'Оранжевый сезон'",
  description: "Лучшие туры по всему миру",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <Main>{children}</Main>
        <Footer />
      </body>
    </html>
  );
}
