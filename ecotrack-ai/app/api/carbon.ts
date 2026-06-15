import { NextResponse } from "next/server";
import { calculateCarbon } from "@/lib/carbonCalculator";

export async function POST(req: Request) {
  const body = await req.json();

  const result = calculateCarbon(body);

  return NextResponse.json(result);
}