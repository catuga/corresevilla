import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { Race } from "@prisma/client";

interface RaceTableProps {
  races: Race[];
}

const distanceBadgeColor: Record<string, string> = {
  "5K": "bg-green-100 text-green-800",
  "10K": "bg-blue-100 text-blue-800",
  "21K": "bg-purple-100 text-purple-800",
  "42K": "bg-red-100 text-red-800",
  Trail: "bg-orange-100 text-orange-800",
};

export default function RaceTable({ races }: RaceTableProps) {
  if (races.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No se encontraron carreras con los filtros seleccionados.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <table className="min-w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
              Fecha
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Nombre
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
              Ciudad
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">
              Provincia
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Distancia
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
              Precio
            </th>
            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Inscripción
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {races.map((race) => (
            <tr key={race.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-3 py-2.5 text-sm text-gray-600 whitespace-nowrap">
                {formatDate(race.date)}
              </td>
              <td className="px-3 py-2.5 text-sm font-medium">
                <Link
                  href={`/carrera/${race.id}`}
                  className="text-gray-900 hover:text-orange-600 transition-colors"
                >
                  {race.name}
                </Link>
              </td>
              <td className="px-3 py-2.5 text-sm text-gray-600 hidden sm:table-cell">
                {race.city}
              </td>
              <td className="px-3 py-2.5 text-sm text-gray-600 hidden md:table-cell">
                {race.region}
              </td>
              <td className="px-3 py-2.5 text-sm">
                <span
                  className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${
                    distanceBadgeColor[race.distance] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {race.distance}
                </span>
              </td>
              <td className="px-3 py-2.5 text-sm text-gray-600 hidden sm:table-cell">
                {race.price || "—"}
              </td>
              <td className="px-3 py-2.5 text-sm">
                {race.inscription ? (
                  <a
                    href={race.inscription}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700 font-medium"
                  >
                    Inscribirse →
                  </a>
                ) : (
                  <span className="text-gray-400">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
