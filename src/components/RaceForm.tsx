"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Race } from "@prisma/client";
import { formatDateInput, REGIONS, DISTANCES, RACE_TYPES } from "@/lib/utils";

interface RaceFormProps {
  race?: Race;
}

export default function RaceForm({ race }: RaceFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      date: (form.elements.namedItem("date") as HTMLInputElement).value,
      city: (form.elements.namedItem("city") as HTMLInputElement).value,
      region: (form.elements.namedItem("region") as HTMLSelectElement).value,
      distance: (form.elements.namedItem("distance") as HTMLSelectElement).value,
      website: (form.elements.namedItem("website") as HTMLInputElement).value,
      type: (form.elements.namedItem("type") as HTMLSelectElement).value,
      inscription: (form.elements.namedItem("inscription") as HTMLInputElement).value || null,
      price: (form.elements.namedItem("price") as HTMLInputElement).value || null,
      notes: (form.elements.namedItem("notes") as HTMLTextAreaElement).value || null,
    };

    const url = race ? `/api/races/${race.id}` : "/api/races";
    const method = race ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setLoading(false);

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Error al guardar la carrera");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  const inputClass =
    "w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className={labelClass}>
          Nombre *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          defaultValue={race?.name}
          className={inputClass}
          placeholder="Maratón de Sevilla"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="date" className={labelClass}>
            Fecha *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={race ? formatDateInput(race.date) : ""}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="distance" className={labelClass}>
            Distancia *
          </label>
          <select
            id="distance"
            name="distance"
            required
            defaultValue={race?.distance || ""}
            className={inputClass}
          >
            <option value="">Seleccionar</option>
            {DISTANCES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="type" className={labelClass}>
          Tipo de carrera *
        </label>
        <select
          id="type"
          name="type"
          required
          defaultValue={race?.type || "Carrera Popular"}
          className={inputClass}
        >
          {RACE_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="city" className={labelClass}>
            Municipio *
          </label>
          <input
            id="city"
            name="city"
            type="text"
            required
            defaultValue={race?.city}
            className={inputClass}
            placeholder="Castilleja de la Cuesta"
          />
        </div>

        <div>
          <label htmlFor="region" className={labelClass}>
            Provincia *
          </label>
          <select
            id="region"
            name="region"
            required
            defaultValue={race?.region || ""}
            className={inputClass}
          >
            <option value="">Seleccionar</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="website" className={labelClass}>
          Web oficial *
        </label>
        <input
          id="website"
          name="website"
          type="url"
          required
          defaultValue={race?.website}
          className={inputClass}
          placeholder="https://..."
        />
      </div>

      <div>
        <label htmlFor="inscription" className={labelClass}>
          Link de inscripción
        </label>
        <input
          id="inscription"
          name="inscription"
          type="url"
          defaultValue={race?.inscription || ""}
          className={inputClass}
          placeholder="https://..."
        />
      </div>

      <div>
        <label htmlFor="price" className={labelClass}>
          Precio
        </label>
        <input
          id="price"
          name="price"
          type="text"
          defaultValue={race?.price || ""}
          className={inputClass}
          placeholder="25€"
        />
      </div>

      <div>
        <label htmlFor="notes" className={labelClass}>
          Notas
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          defaultValue={race?.notes || ""}
          className={inputClass}
          placeholder="Información adicional sobre la carrera..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-orange-600 text-white px-6 py-2 rounded text-sm font-medium hover:bg-orange-700 disabled:opacity-50 transition-colors"
        >
          {loading ? "Guardando..." : race ? "Guardar cambios" : "Crear carrera"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="border border-gray-300 text-gray-700 px-6 py-2 rounded text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
