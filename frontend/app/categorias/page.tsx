"use client";
import { useState, useEffect } from "react";
import axios from "axios";

interface Categoria {
  id: number;
  nombre: string;
}

export default function Categorias() {
  const [nombre, setNombre] = useState("");
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  // Cargar categorías
  const cargarCategorias = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/categorias");
      setCategorias(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    cargarCategorias();
  }, []);

  // Crear categoría
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/api/categorias", { nombre });
      setNombre("");
      cargarCategorias(); // recargar lista
      alert("Categoría creada con éxito");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Categorías</h2>

      {/* Formulario para nueva categoría */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 max-w-md mb-6">
        <input
          type="text"
          className="border p-2 rounded"
          placeholder="Nombre de la categoría"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Agregar Categoría
        </button>
      </form>

      {/* Listado de categorías */}
      <div className="grid gap-2 max-w-md">
        {categorias.map((c) => (
          <div key={c.id} className="p-2 border rounded bg-white">
            {c.nombre}
          </div>
        ))}
      </div>
    </div>
  );
}
