/*"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  // Función para obtener usuarios desde el backend
  const fetchUsuarios = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/usuarios");
      setUsuarios(res.data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
      alert("No se pudo obtener la lista de usuarios");
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Lista de Usuarios</h2>
      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <ul className="border rounded p-4">
          {usuarios.map((user) => (
            <li key={user.id} className="mb-2">
              <span className="font-semibold">{user.nombre}</span> - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

*/
"use client";
import { useEffect, useState } from "react";
import axios from "axios";

interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/usuarios");
      setUsuarios(res.data);
    } catch (err) {
      console.error(err);
      alert("No se pudieron obtener los usuarios");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Lista de Usuarios</h2>
      {usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <ul className="border rounded p-4">
          {usuarios.map((user) => (
            <li key={user.id} className="mb-2">
              <span className="font-semibold">{user.nombre}</span> - {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
