import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Header from "./components/header";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gersoot",
  description: "Games and more",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${nunito.variable}`}>
      <body className="min-h-full flex flex-col">
        <header className="absolute top-0 left-0 right-0 z-50">
          <Header />
        </header>
        <section>{children}</section>
      </body>
    </html>
  );
}
