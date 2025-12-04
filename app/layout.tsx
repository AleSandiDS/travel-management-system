import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Travel Management System",
  description: "Sistema de gestión de destinos turísticos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
