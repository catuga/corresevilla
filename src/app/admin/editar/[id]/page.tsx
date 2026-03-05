import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import RaceForm from "@/components/RaceForm";

interface Props {
  params: { id: string };
}

export default async function EditarCarreraPage({ params }: Props) {
  const id = parseInt(params.id);
  if (isNaN(id)) notFound();

  const race = await prisma.race.findUnique({ where: { id } });
  if (!race) notFound();

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900 mb-6">
        Editar: {race.name}
      </h1>
      <RaceForm race={race} />
    </div>
  );
}
