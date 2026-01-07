import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { DailyNoteItem } from "@/lib/MongoDB/models/DailyNoteItem";

const pad2 = (n: number) => String(n).padStart(2, "0");

export async function GET(req: Request) {
  await connectToDB();

  const { searchParams } = new URL(req.url);
  const year = Number(searchParams.get("year"));
  const month = Number(searchParams.get("month")); // 1..12

  if (!year || !month || month < 1 || month > 12) {
    return NextResponse.json({ error: "year & month required" }, { status: 400 });
  }

  // dateKey string range (YYYY-MM-DD) -> lexicographic works
  const startKey = `${year}-${pad2(month)}-01`;

  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;
  const endKey = `${nextYear}-${pad2(nextMonth)}-01`;

  const days = await DailyNoteItem.distinct("dateKey", {
    dateKey: { $gte: startKey, $lt: endKey },
  });

  return NextResponse.json(days);
}
