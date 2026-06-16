import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Huy Le — Software Engineer Portfolio",
  description:
    "Le Tran Gia Huy — Software Engineer | AI-Native Development. From the Mekong Delta, Vietnam.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
