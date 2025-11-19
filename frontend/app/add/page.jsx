"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function AddTask() {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  // --- Categorías ---
  const [categoriaId, setCategoriaId] = useState("");
  const [categorias, setCategorias] = useState([]);

  // --- Editar tarea ---
  const [editingTask, setEditingTask] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  // 📌 Cargar categorías al iniciar
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/categorias");
        setCategorias(res.data);
      } catch (err) {
        console.log("Error cargando categorías:", err);
      }
    };

    fetchCategorias();
  }, []);

  // 📌 Crear tarea
  const HandleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:4000/api/tasks", {
      titulo,
      descripcion,
      categoria_id: categoriaId,
    });

    setTitulo("");
    setDescripcion("");
    setCategoriaId("");

    alert("Tarea creada con éxito");
  };

  // 📌 Actualizar tarea
  const handleUpdate = async () => {
    if (!editingTask) return;

    await axios.put(`http://localhost:4000/api/tasks/${editingTask.id}`, {
      titulo: newTitle,
      descripcion: newDescription,
      categoria_id: categoriaId, // si lo quieres editar luego
    });

    alert("Tarea actualizada");
    setEditingTask(null);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Agregar nueva Tarea</h2>

      {/* Formulario para crear tarea */}
      <form onSubmit={HandleSubmit} className="flex flex-col gap-2 max-w-md">
        <input
          className="border p-2 rounded"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <textarea
          className="border p-2 rounded"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        {/* SELECT de categorías */}
        <select
          className="border p-2 rounded"
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
        >
          <option value="">Selecciona una Categoría</option>

          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nombre}
            </option>
          ))}
        </select>

        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Guardar
        </button>
      </form>

      {/* Formulario de edición */}
      {editingTask && (
        <div className="mt-6 p-4 border rounded bg-gray-100 max-w-md">
          <h3 className="font-bold mb-2">Editar Tarea</h3>

          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border p-2 rounded mb-2 w-full"
          />

          <textarea
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            className="border p-2 rounded mb-2 w-full"
          />

          <div className="flex gap-2">
            <button
              className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
              onClick={handleUpdate}
            >
              Guardar cambios
            </button>

            <button
              className="bg-gray-400 text-white py-2 px-4 rounded hover:bg-gray-500"
              onClick={() => setEditingTask(null)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
