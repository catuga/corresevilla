import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corre Sevilla | Calendario de Carreras en Andalucía",
  description:
    "Consulta el calendario de carreras populares en Sevilla y toda Andalucía. Maratones, medias maratones, 10K, 5K y trail.",
  keywords: "carreras populares, running, Sevilla, Andalucía, maratón, 10K, 5K, trail",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  );
}
