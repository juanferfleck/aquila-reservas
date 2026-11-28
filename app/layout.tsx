import type { Metadata, Viewport } from "next";
import { Montserrat, Raleway } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aquila Evolución",
  description:
    "Reservá tu clase de prueba gratuita de calistenia en Aquila Evolución. Cupos limitados.",
  openGraph: {
    title: "Aquila Evolución",
    description: "Reservá tu clase de prueba gratuita de calistenia. Cupos limitados.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#243b5a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${montserrat.variable} ${raleway.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
