import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import { Suspense } from "react";
import RaceCalendar from "@/components/RaceCalendar";
import { REGIONS, DISTANCES, MONTHS } from "@/lib/utils";

interface SearchParams {
  region?: string;
  distance?: string;
  month?: string;
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const where: Record<string, unknown> = {};

  if (searchParams.region) {
    where.region = searchParams.region;
  }
  if (searchParams.distance) {
    where.distance = searchParams.distance;
  }
  if (searchParams.month) {
    const month = parseInt(searchParams.month);
    const year = 2026;
    where.date = {
      gte: new Date(year, month - 1, 1),
      lt: new Date(year, month, 1),
    };
  }

  const races = await prisma.race.findMany({
    where,
    orderBy: { date: "asc" },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Corre<span className="text-orange-500">Sevilla</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Calendario de carreras populares en Andalucía
            </p>
          </div>
          <nav className="text-sm text-gray-500">
            <a href="/" className="hover:text-orange-500">Inicio</a>
          </nav>
        </div>
      </header>

      {/* AdSense placeholder top */}
      <div className="max-w-6xl mx-auto px-4 mt-4">
        <div className="bg-gray-200 text-gray-400 text-xs text-center py-4 rounded">
          Publicidad — Google AdSense
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6 items-center">
              <form method="GET" className="flex flex-wrap gap-2 items-center">
                <select
                  name="region"
                  defaultValue={searchParams.region || ""}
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
                  name="distance"
                  defaultValue={searchParams.distance || ""}
                  className="text-sm border border-gray-300 rounded px-2 py-1.5 bg-white focus:outline-none focus:border-orange-500"
                >
                  <option value="">Todas las distancias</option>
                  {DISTANCES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  className="text-sm bg-orange-500 text-white px-3 py-1.5 rounded hover:bg-orange-600 transition-colors"
                >
                  Filtrar
                </button>

                {(searchParams.region || searchParams.distance || searchParams.month) && (
                  <a href="/" className="text-sm text-gray-500 hover:text-gray-700 underline">
                    Limpiar
                  </a>
                )}
              </form>
            </div>

            {/* Race calendar grouped by month then by day */}
            <Suspense fallback={<div className="text-gray-400 text-sm">Cargando...</div>}>
              <RaceCalendar races={races} activeMonth={searchParams.month} />
            </Suspense>

            {races.length === 0 && (
              <div className="text-center py-16 text-gray-400 text-sm">
                No se encontraron carreras con los filtros seleccionados.
              </div>
            )}
          </main>

          {/* Month sidebar */}
          <aside className="hidden lg:block w-44 flex-shrink-0">
            <MonthSidebar activeMonth={searchParams.month} />
          </aside>
        </div>
      </div>

      {/* AdSense placeholder bottom */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="bg-gray-200 text-gray-400 text-xs text-center py-4 rounded">
          Publicidad — Google AdSense
        </div>
      </div>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
          © 2026 CorreSevilla · Calendario de carreras populares en Andalucía
        </div>
      </footer>
    </div>
  );
}

function MonthSidebar({ activeMonth }: { activeMonth?: string }) {
  const currentYear = 2026;

  return (
    <div>
      <div className="text-right text-sm font-bold text-gray-700 mb-2">
        {currentYear}
      </div>
      <div className="space-y-0.5">
        {MONTHS.map((m) => {
          const isActive = activeMonth === m.value;
          return (
            <a
              key={m.value}
              href={`/?month=${m.value}`}
              className={`block px-3 py-1.5 text-sm font-bold italic rounded transition-colors ${
                isActive
                  ? "bg-orange-500 text-white"
                  : "bg-slate-700 text-white hover:bg-slate-600"
              }`}
            >
              {m.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
