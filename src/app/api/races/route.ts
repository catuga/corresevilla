import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get("region");
  const distance = searchParams.get("distance");

  const where: Record<string, unknown> = {};
  if (region) where.region = region;
  if (distance) where.distance = distance;

  const races = await prisma.race.findMany({
    where,
    orderBy: { date: "asc" },
  });

  return NextResponse.json(races);
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { name, date, city, region, distance, type, website, inscription, price, notes } = body;

  if (!name || !date || !city || !region || !distance || !website) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const race = await prisma.race.create({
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

  return NextResponse.json(race, { status: 201 });
}
