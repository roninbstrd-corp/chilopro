"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<"gimnasios" | "ejercicios">("gimnasios");
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<any>({});
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (user && (user.tipo === "admin" || user.tipo === "programador")) {
      loadData();
    } else {
      router.push("/");
    }
  }, [user, tab]);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/save-data?tipo=${tab}`);
      const data = await response.json();
      setItems(data || []);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setLoading(false);
  };

  const handleSave = async () => {
    try {
      const response = await fetch("/api/admin/save-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo: tab, datos: formData }),
      });

      if (response.ok) {
        await loadData();
        setFormData({});
        setEditingId(null);
        alert("Guardado exitosamente!");
      }
    } catch (error) {
      console.error("Error saving:", error);
      alert("Error al guardar");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este item?")) return;

    try {
      const response = await fetch("/api/admin/save-data", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo: tab, id }),
      });

      if (response.ok) {
        await loadData();
        alert("Eliminado exitosamente!");
      }
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const handleEdit = (item: any) => {
    setFormData(item);
    setEditingId(item.id);
  };

  if (!user || (user.tipo !== "admin" && user.tipo !== "programador")) {
    return null;
  }

  return (
    <div className="py-12 px-4 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-secondary">
          🔧 Panel de <span className="text-primary">Administración</span>
        </h1>
        <p className="text-gray-600 mb-8">Gestiona gimnasios y ejercicios</p>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setTab("gimnasios")}
            className={`pb-4 px-6 font-semibold transition ${
              tab === "gimnasios"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            🏋️‍♂️ Gimnasios
          </button>
          <button
            onClick={() => setTab("ejercicios")}
            className={`pb-4 px-6 font-semibold transition ${
              tab === "ejercicios"
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-primary"
            }`}
          >
            💪 Ejercicios
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold text-secondary mb-4">
                {editingId ? "✏️ Editar" : "➕ Crear Nuevo"}
              </h2>
              <div className="space-y-4">
                {tab === "gimnasios" ? (
                  <>
                    <input
                      type="text"
                      placeholder="Nombre del gimnasio"
                      value={formData.nombre || ""}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Ubicación"
                      value={formData.ubicacion || ""}
                      onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="Rating (0-5)"
                      value={formData.rating || ""}
                      onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Precio"
                      value={formData.precio || ""}
                      onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="number"
                      placeholder="ChiloScore"
                      value={formData.chiloScore || ""}
                      onChange={(e) => setFormData({ ...formData, chiloScore: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      placeholder="Nombre del ejercicio"
                      value={formData.nombre || ""}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Categoría"
                      value={formData.categoria || ""}
                      onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <select
                      value={formData.nivel || ""}
                      onChange={(e) => setFormData({ ...formData, nivel: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">Nivel</option>
                      <option value="Principiante">Principiante</option>
                      <option value="Intermedio">Intermedio</option>
                      <option value="Avanzado">Avanzado</option>
                    </select>
                  </>
                )}
                <button
                  onClick={handleSave}
                  className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition"
                >
                  {editingId ? "Actualizar" : "Crear"}
                </button>
                {editingId && (
                  <button
                    onClick={() => {
                      setFormData({});
                      setEditingId(null);
                    }}
                    className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold transition"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lista */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-secondary mb-4">Lista ({items.length})</h2>
              {loading ? (
                <p className="text-gray-600">Cargando...</p>
              ) : items.length === 0 ? (
                <p className="text-gray-600">No hay items guardados aún</p>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                    >
                      <div>
                        <h3 className="font-bold text-secondary">{item.nombre}</h3>
                        <p className="text-sm text-gray-600">{item.ubicacion || item.categoria}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
