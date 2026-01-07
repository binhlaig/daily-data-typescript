import { DailyNoteItem } from "@/lib/MongoDB/models/DailyNoteItem";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextResponse } from "next/server";

type Ctx = { params: Promise<{ id: string }> };

// ✅ UPDATE
export async function PATCH(req: Request, ctx: Ctx) {
  await connectToDB();

  const { id } = await ctx.params; // ✅ IMPORTANT
  if (!id) {
    return NextResponse.json({ error: "Missing id param" }, { status: 400 });
  }

  const body = await req.json();

  const updated = await DailyNoteItem.findByIdAndUpdate(
    id,
    {
      time: (body.time ?? "").trim(),
      title: body.title ?? "",
      content: body.content ?? "",
      tags: Array.isArray(body.tags) ? body.tags : [],
      mood: body.mood ?? "",
      isPinned: !!body.isPinned,
    },
    { new: true }
  ).lean();

  if (!updated) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json(updated);
}

// ✅ DELETE
export async function DELETE(_req: Request, ctx: Ctx) {
  await connectToDB();

  const { id } = await ctx.params; // ✅ IMPORTANT
  if (!id) {
    return NextResponse.json({ error: "Missing id param" }, { status: 400 });
  }

  const deleted = await DailyNoteItem.findByIdAndDelete(id).lean();

  if (!deleted) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, id: deleted._id });
}
