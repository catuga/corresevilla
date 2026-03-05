"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { REGIONS, DISTANCES, MONTHS } from "@/lib/utils";

export default function RaceFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
      return params.toString();
    },
    [searchParams]
  );

  const handleChange = (name: string, value: string) => {
    const qs = createQueryString(name, value);
    router.push(pathname + (qs ? `?${qs}` : ""));
  };

  const hasFilters =
    searchParams.get("region") ||
    searchParams.get("distance") ||
    searchParams.get("month");

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <select
        value={searchParams.get("region") || ""}
        onChange={(e) => handleChange("region", e.target.value)}
        className="text-sm border border-gray-300 rounded px-2 py-1.5 bg-white focus:outline-none focus:border-orange-500"
      >
        <option value="">Todas las provincias</option>
        {REGIONS.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>

      <select
        value={searchParams.get("distance") || ""}
        onChange={(e) => handleChange("distance", e.target.value)}
        className="text-sm border border-gray-300 rounded px-2 py-1.5 bg-white focus:outline-none focus:border-orange-500"
      >
        <option value="">Todas las distancias</option>
        {DISTANCES.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <select
        value={searchParams.get("month") || ""}
        onChange={(e) => handleChange("month", e.target.value)}
        className="text-sm border border-gray-300 rounded px-2 py-1.5 bg-white focus:outline-none focus:border-orange-500"
      >
        <option value="">Todos los meses</option>
        {MONTHS.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>

      {hasFilters && (
        <button
          onClick={() => router.push(pathname)}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
}
