import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cafe AURA — 光と香りに包まれる、都会のオアシス",
  description:
    "東京・表参道の隠れ家カフェ。厳選スペシャルティコーヒーと自家製スイーツをどうぞ。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
