"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface Task {
  id: number;
  titulo: string;
  descripcion: string;
  categoria_id: number | null;
}

interface Categoria {
  id: number;
  nombre: string;
  color: string;
}

export default function TaskListPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [filtroCategoria, setFiltroCategoria] = useState<number | "">("");

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategoriaId, setNewCategoriaId] = useState<number | "">("");

  useEffect(() => {
    fetchTasks();
    fetchCategorias();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchCategorias = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/categorias");
      setCategorias(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setNewTitle(task.titulo);
    setNewDescription(task.descripcion);
    setNewCategoriaId(task.categoria_id ?? "");
  };

  const handleUpdate = async () => {
    if (!editingTask) return;

    try {
      const res = await axios.put(
        `http://localhost:4000/api/task/${editingTask.id}`,
        {
          titulo: newTitle,
          descripcion: newDescription,
          categoria_id: newCategoriaId || null,
        }
      );
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? res.data : t))
      );
      setEditingTask(null);
    } catch (err) {
      alert("Error al actualizar la tarea");
      console.log(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Deseas eliminar esta tarea?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/task/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert("Error al eliminar la tarea");
    }
  };

  const tareasFiltradas =
    filtroCategoria === ""
      ? tasks
      : tasks.filter((t) => t.categoria_id === filtroCategoria);

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Lista de Tareas</h2>

      <select
        className="border p-2 rounded mb-4"
        value={filtroCategoria}
        onChange={(e) =>
          setFiltroCategoria(e.target.value === "" ? "" : Number(e.target.value))
        }
      >
        <option value="">Todas las categorías</option>
        {categorias.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.nombre}
          </option>
        ))}
      </select>

      <div className="grid gap-4">
        {tareasFiltradas.map((t) => {
          const cat = categorias.find((c) => c.id === t.categoria_id);
          return (
            <div
              key={t.id}
              className="p-4 border rounded shadow bg-white"
              style={{ backgroundColor: cat?.color || "#fff" }}
            >
              <h3 className="font-semibold text-lg">{t.titulo}</h3>
              <p>{t.descripcion}</p>
              {cat && (
                <span className="inline-block mt-2 px-2 py-1 text-sm rounded bg-black/10">
                  {cat.nombre}
                </span>
              )}
              <div className="flex gap-3 mt-3">
                <button
                  className="bg-yellow-500 text-white py-1 px-2 rounded hover:bg-yellow-600"
                  onClick={() => handleEdit(t)}
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white py-1 px-2 rounded hover:bg-red-600"
                  onClick={() => handleDelete(t.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          );
        })}
      </div>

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
          <select
            className="border p-2 rounded mb-2 w-full"
            value={newCategoriaId}
            onChange={(e) =>
              setNewCategoriaId(
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
          >
            <option value="">Sin categoría</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>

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
