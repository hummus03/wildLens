import { NextRequest, NextResponse } from "next/server";
import { ANIMAL_NAMES } from "@/lib/animalNames";
import prisma from "../../../lib/db";

export async function POST(request: NextRequest) {
  const data = await request.json();
  const { animalName } = data;
  if (animalName) {
    let user;
    try {
      user = await prisma.animal.create({
        data: { name: animalName }
      });
    } catch (e) {
      console.log(e)
      return NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status: 500 })
    }
    return NextResponse.json(user);
  }
  return NextResponse.json({ error: 'Invalid params' }, { status: 500 });
}

export async function GET() {
  try {
    let animals = await prisma.animal.findMany({ orderBy: { name: "asc" } });
    if (animals.length === 0) {
      await prisma.animal.createMany({
        data: ANIMAL_NAMES.map((name) => ({ name })),
      });
      animals = await prisma.animal.findMany({ orderBy: { name: "asc" } });
    }
    return NextResponse.json(animals);
  } catch (e) {
    console.log(e);
    return NextResponse.json(
      { error: e instanceof Error ? e.message : String(e) },
      { status: 500 }
    );
  }
}