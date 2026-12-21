import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "SELFHUB // Protocolo & Hoja de Ruta",
  description:
    "Arquitectura resistente a censura: bundles Git cifrados, espejos en Drive, bitácora por correo y verificación criptográfica.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-mono bg-[#070908] text-[#d6e2d8] antialiased selection:bg-[#39ff88]/25 selection:text-[#39ff88]`}
      >
        {children}
      </body>
    </html>
  );
}