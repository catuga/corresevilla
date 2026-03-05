"use client";

import { useRouter } from "next/navigation";

export default function DeleteRaceButton({ id, name }: { id: number; name: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm(`¿Eliminar "${name}"?`)) return;

    const res = await fetch(`/api/races/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
    } else {
      alert("Error al eliminar la carrera");
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="text-xs text-red-600 hover:text-red-700 font-medium"
    >
      Eliminar
    </button>
  );
}
