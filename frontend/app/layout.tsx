//"use client";

import "./globals.css";
import { ReactNode } from "react";
import Link from "next/link";

export const metadata = { title: "TaskHub", description: "Gestor de tareas" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-100 text-gray-900">
        <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="font-bold text-xl">TaskHub</h1>
          <div>
            <Link href="/" className="mx-2 hover:underline">Inicio</Link>
            <Link href="/add" className="mx-2 hover:underline">Nueva tarea</Link>
            <Link href="/categorias" className="mx-2 hover:underline">Categorías</Link>
          </div>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}