import { DailyNote } from "@/lib/MongoDB/models/DailyNote";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  await connectToDB();
  const { searchParams } = new URL(req.url);
  const dateKey = searchParams.get("dateKey");

  if (dateKey) {
    const note = await DailyNote.findOne({ dateKey }).lean();
    return NextResponse.json(note ?? null);
  }

  const notes = await DailyNote.find().sort({ dateKey: -1 }).limit(200).lean();
  return NextResponse.json(notes);
}

export async function POST(req: Request) {
  await connectToDB();
  const body = await req.json();

  const { dateKey, title = "", content = "", tags = [], mood = "", isPinned = false } = body ?? {};
  if (!dateKey) return NextResponse.json({ error: "dateKey required" }, { status: 400 });

  const saved = await DailyNote.findOneAndUpdate(
    { dateKey },
    { $set: { dateKey, title, content, tags, mood, isPinned } },
    { upsert: true, new: true }
  );

  return NextResponse.json(saved);
}

export async function DELETE(req: Request) {
  await connectToDB();
  const { searchParams } = new URL(req.url);
  const dateKey = searchParams.get("dateKey");
  if (!dateKey) return NextResponse.json({ error: "dateKey required" }, { status: 400 });

  await DailyNote.deleteOne({ dateKey });
  return NextResponse.json({ ok: true });
}

