import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const race = await prisma.race.findUnique({
    where: { id: parseInt(params.id) },
  });
  if (!race) return { title: "Carrera no encontrada" };
  return {
    title: `${race.name} — CorreSevilla`,
    description: `${race.name} en ${race.city} (${race.region}) — ${race.distance} — ${formatDate(race.date)}`,
  };
}

export default async function RaceDetailPage({ params }: Props) {
  const id = parseInt(params.id);
  if (isNaN(id)) notFound();

  const race = await prisma.race.findUnique({ where: { id } });
  if (!race) notFound();

  const fields = [
    { label: "Fecha", value: formatDate(race.date) },
    { label: "Ciudad", value: race.city },
    { label: "Provincia", value: race.region },
    { label: "Tipo", value: race.type },
    { label: "Distancia", value: race.distance },
    { label: "Precio", value: race.price || "—" },
    { label: "Web oficial", value: race.website, isLink: true },
    { label: "Inscripción", value: race.inscription || null, isLink: true },
    { label: "Notas", value: race.notes || null },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900 tracking-tight">
            Corre<span className="text-orange-500">Sevilla</span>
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-orange-500">
            ← Volver al calendario
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {/* Month header style */}
        <div className="bg-slate-800 text-white px-4 py-2 rounded-t-sm">
          <span className="text-xs text-slate-400 uppercase tracking-wider">
            {race.region} · {race.distance}
          </span>
        </div>

        <div className="bg-white border border-t-0 border-gray-200 rounded-b-sm">
          {/* Race name & date */}
          <div className="px-6 py-5 border-b border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900">{race.name}</h1>
            <p className="text-orange-500 font-semibold mt-1">
              {formatDate(race.date)} · {race.city}
            </p>
          </div>

          {/* Details */}
          <div className="divide-y divide-gray-100">
            {fields.map(({ label, value, isLink }) => {
              if (!value) return null;
              return (
                <div
                  key={label}
                  className="px-6 py-3 flex items-start gap-4"
                >
                  <dt className="text-sm text-gray-500 w-28 flex-shrink-0">{label}</dt>
                  <dd className="text-sm text-gray-900 flex-1">
                    {isLink && value !== "—" ? (
                      <a
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-600 hover:text-orange-700 underline break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          {race.inscription && (
            <div className="px-6 py-5 border-t border-gray-100">
              <a
                href={race.inscription}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-orange-500 text-white font-semibold px-6 py-2.5 rounded hover:bg-orange-600 transition-colors"
              >
                Inscribirse →
              </a>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white mt-8">
        <div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-gray-400">
          © 2026 CorreSevilla · Calendario de carreras populares en Andalucía
        </div>
      </footer>
    </div>
  );
}
