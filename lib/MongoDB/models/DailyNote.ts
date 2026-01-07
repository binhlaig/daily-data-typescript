import mongoose, { Schema, models, model } from "mongoose";

const DailyNoteSchema = new Schema(
  {
    dateKey: { type: String, required: true, unique: true, index: true }, // "YYYY-MM-DD"
    title: { type: String, default: "" },
    content: { type: String, default: "" }, // long note
    mood: { type: String, default: "" }, // optional: "good/bad/..."
    tags: { type: [String], default: [] }, // optional
    isPinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const DailyNote = models.DailyNote || model("DailyNote", DailyNoteSchema);
