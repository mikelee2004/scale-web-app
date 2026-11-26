import type { Metadata } from "next";
import { Onest, Poppins } from "next/font/google";
import "./globals.css";

import localFont from 'next/font/local'

// Шрифты
const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});


const onest = Onest({
  subsets: ['cyrillic', "latin"],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-onest',
  display: 'swap',
})

// Метаданные
export const metadata: Metadata = {
  title: "Главная - scale.angel",
  description: "Generated",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${poppins.variable} ${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
