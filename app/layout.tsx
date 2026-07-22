import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";
import { AuthProvider } from "@/contexts/AuthContext";
import { RutinaProvider } from "@/contexts/RutinaContext";
import SideShortcutPanel from "@/components/SideShortcutPanel";
import BlockNotasPanel from "@/components/BlockNotasPanel";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ChiloPro - Tu compañero inteligente de fitness",
  description: "Encuentra gimnasios chilos, aprende ejercicios pro y conéctate con tu comunidad fitness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className={inter.className}>
        <Script
          src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
          integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
          crossOrigin=""
          strategy="beforeInteractive"
        />
        <AuthProvider>
          <RutinaProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <SideShortcutPanel />
            <BlockNotasPanel />
            <Footer />
          </RutinaProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
