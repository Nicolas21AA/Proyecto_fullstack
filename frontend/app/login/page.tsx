/*
"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

const handleLogin = async (e: any) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:4000/api/auth/login", { email, password });
    if (res.data.success) {
      localStorage.setItem("userId", res.data.userId);
      alert("Login exitoso");
      router.push("/tareas");
    } else {
      alert("Credenciales incorrectas");
    }
  } catch (error: any) {
    alert("Error en la conexión con el servidor");
    console.error(error);
  }
};

  return (
    <div className="max-w-sm mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>

      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          type="submit"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
*/
"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });

      if (res.data.success) {
        localStorage.setItem("userId", res.data.userId);
        alert("Inicio de sesión exitoso");
        router.push("/tareas"); // Redirige a tareas
      } else {
        alert(res.data.message || "Credenciales incorrectas");
      }
    } catch (error: any) {
      alert("Error en la conexión con el servidor");
      console.error(error);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>

      <form onSubmit={handleLogin} className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Entrar
        </button>
      </form>
      <p className="mt-4 text-sm">
        ¿No tienes cuenta? <a href="/register" className="text-blue-600">Regístrate aquí</a>
      </p>
    </div>
  );
}

