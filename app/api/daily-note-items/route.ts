import { DailyNoteItem } from "@/lib/MongoDB/models/DailyNoteItem";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextResponse } from "next/server";


export async function GET(req: Request) {
  await connectToDB();
  const { searchParams } = new URL(req.url);
  const dateKey = searchParams.get("dateKey") || "";
  const rows = await DailyNoteItem.find({ dateKey }).lean();
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  await connectToDB();
  const body = await req.json();

  const doc = await DailyNoteItem.create({
    dateKey: body.dateKey,
    time: (body.time ?? "").trim(), // ✅
    title: body.title ?? "",
    content: body.content ?? "",
    tags: Array.isArray(body.tags) ? body.tags : [],
    mood: body.mood ?? "",
    isPinned: !!body.isPinned,
  });

  return NextResponse.json(doc);
}
