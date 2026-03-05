import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

interface Params {
  params: { id: string };
}

export async function GET(_req: NextRequest, { params }: Params) {
  const id = parseInt(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const race = await prisma.race.findUnique({ where: { id } });
  if (!race) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(race);
}

export async function PUT(request: NextRequest, { params }: Params) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { name, date, city, region, distance, type, website, inscription, price, notes } = body;

  if (!name || !date || !city || !region || !distance || !website) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const race = await prisma.race.update({
      where: { id },
      data: {
        name,
        date: new Date(date),
        city,
        region,
        distance,
        type: type || "Carrera Popular",
        website,
        inscription: inscription || null,
        price: price || null,
        notes: notes || null,
      },
    });
    return NextResponse.json(race);
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: Params) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id);
  if (isNaN(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    await prisma.race.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
