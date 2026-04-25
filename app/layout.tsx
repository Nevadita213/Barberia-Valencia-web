import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barbería Valencia Barber Shop",
  description:
    "Landing page profesional para Barbería Valencia Barber Shop, enfocada en reservas, confianza local y presentación de servicios."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
