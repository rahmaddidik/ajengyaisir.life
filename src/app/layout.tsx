//#region import
import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import { ThemeProvider } from "@/theme/ThemeProvider";
import "./globals.css";
//#endregion

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ajeng & Yaisir Wedding Invitation",
  description:
    "You are cordially invited to the wedding of Triana Ajeng Adzkiya & Muhammad Yaisir Alfa Nur Rosyid - 28 Maret 2026",
  openGraph: {
    title: "Ajeng & Yaisir Wedding Invitation",
    description:
      "You are cordially invited to the wedding of Triana Ajeng Adzkiya & Muhammad Yaisir Alfa Nur Rosyid",
    type: "website",
    url: "https://ajengyaisir.life",
    siteName: "Ajeng & Yaisir Wedding",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ajeng & Yaisir Wedding Invitation",
      },
    ],
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajeng & Yaisir Wedding Invitation",
    description:
      "You are cordially invited to the wedding of Triana Ajeng Adzkiya & Muhammad Yaisir Alfa Nur Rosyid",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={raleway.variable}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
