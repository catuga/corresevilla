import Link from "next/link";
import { Race } from "@prisma/client";
import { MONTHS } from "@/lib/utils";

const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

interface RaceCalendarProps {
  races: Race[];
  activeMonth?: string;
}

type GroupedByMonth = {
  month: number;
  monthLabel: string;
  days: {
    dateKey: string;
    dayNum: string;
    dayName: string;
    races: Race[];
  }[];
};

function groupRacesByMonthAndDay(races: Race[]): GroupedByMonth[] {
  const monthMap: Record<number, Record<string, Race[]>> = {};

  for (const race of races) {
    const d = new Date(race.date);
    const month = d.getMonth() + 1;
    const dateKey = d.toISOString().split("T")[0];

    if (!monthMap[month]) monthMap[month] = {};
    if (!monthMap[month][dateKey]) monthMap[month][dateKey] = [];
    monthMap[month][dateKey].push(race);
  }

  const result: GroupedByMonth[] = [];

  for (const monthStr of Object.keys(monthMap).sort((a, b) => Number(a) - Number(b))) {
    const month = Number(monthStr);
    const dayMap = monthMap[month];
    const monthLabel = MONTHS.find((m) => m.value === String(month))?.label || "";

    const days = Object.keys(dayMap)
      .sort((a, b) => a.localeCompare(b))
      .map((dateKey) => {
        const dayRaces = dayMap[dateKey];
        const d = new Date(dateKey + "T12:00:00");
        const dayNum = String(d.getDate()).padStart(2, "0") + "/" + String(month).padStart(2, "0");
        const dayName = DAY_NAMES[d.getDay()];
        return { dateKey, dayNum, dayName, races: dayRaces };
      });

    result.push({ month, monthLabel, days });
  }

  return result;
}

const distanceBadgeColor: Record<string, string> = {
  "5K": "bg-green-100 text-green-800",
  "10K": "bg-blue-100 text-blue-800",
  "21K": "bg-purple-100 text-purple-800",
  "42K": "bg-red-100 text-red-800",
  Trail: "bg-orange-100 text-orange-800",
};

export default function RaceCalendar({ races, activeMonth }: RaceCalendarProps) {
  if (races.length === 0) return null;

  const grouped = groupRacesByMonthAndDay(races);

  return (
    <div className="space-y-8">
      {grouped.map(({ month, monthLabel, days }) => (
        <div key={month} id={`mes-${month}`}>
          {/* Month header — dark blue like in the reference */}
          <div className="bg-slate-800 text-white px-4 py-2 rounded-sm mb-0">
            <span className="font-bold italic text-base">{monthLabel}</span>
          </div>

          {/* Days within month */}
          <div className="bg-white border border-t-0 border-gray-200 rounded-b-sm divide-y divide-gray-100">
            {days.map(({ dateKey, dayNum, dayName, races: dayRaces }, dayIdx) => (
              <div key={dateKey}>
                {/* Day sub-header */}
                <div className="px-4 py-2 bg-gray-50">
                  <span className="text-orange-500 font-bold text-sm">
                    {dayNum}&nbsp;&nbsp;{dayName}
                  </span>
                </div>

                {/* Races for this day */}
                <div className="divide-y divide-dashed divide-gray-200">
                  {dayRaces.map((race) => (
                    <div
                      key={race.id}
                      className="px-4 py-2 flex items-center gap-4 hover:bg-orange-50 transition-colors group"
                    >
                      {/* Race name */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/carrera/${race.id}`}
                          className="text-sm font-semibold text-gray-800 group-hover:text-orange-600 transition-colors"
                        >
                          {race.name}
                        </Link>
                      </div>

                      {/* City, Province */}
                      <div className="hidden sm:block w-48 text-sm text-gray-500 truncate">
                        {race.city}, {race.region}
                      </div>

                      {/* Type */}
                      <div className="hidden md:block w-36 text-sm text-gray-500 truncate">
                        {race.type}
                      </div>

                      {/* Distance */}
                      <div className="w-16 text-sm text-gray-600 text-right">
                        {race.distance}
                      </div>

                      {/* Inscription badge or price */}
                      <div className="w-32 text-right">
                        {race.inscription ? (
                          <a
                            href={race.inscription}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-xs font-semibold bg-slate-700 text-white px-2 py-0.5 rounded hover:bg-orange-500 transition-colors"
                          >
                            INSCRIPCIONES
                          </a>
                        ) : race.price ? (
                          <span className="text-xs text-gray-500">{race.price}</span>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
