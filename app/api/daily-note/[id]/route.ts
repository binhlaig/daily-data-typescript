import { DailyNote } from "@/lib/MongoDB/models/DailyNote";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  await connectToDB();
  const body = await req.json();

  const updated = await DailyNote.findByIdAndUpdate(
    params.id,
    { $set: body },
    { new: true }
  ).lean();

  return NextResponse.json(updated);
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  await connectToDB();
  await DailyNote.deleteOne({ _id: params.id });
  return NextResponse.json({ ok: true });
}
