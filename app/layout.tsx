import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://crimsonacquisition.com"),
  title: "Crimson Acquisition | Real Estate Acquisition Consulting",
  description:
    "Real estate acquisition consulting and strategy for new and private investors, including market selection, buy box creation, deal review, and professional coordination.",
  openGraph: {
    title: "Crimson Acquisition",
    description:
      "Real Estate Acquisition Consulting & Strategy for new and private investors.",
    url: "https://crimsonacquisition.com",
    siteName: "Crimson Acquisition",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
