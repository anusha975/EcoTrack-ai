import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: Request) {
  const { footprint } = await req.json();

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
User carbon footprint is ${footprint} kg CO2.
Suggest personalized actions to reduce emissions.
`;

  const result = await model.generateContent(prompt);

  return NextResponse.json({
    advice: result.response.text(),
  });
}