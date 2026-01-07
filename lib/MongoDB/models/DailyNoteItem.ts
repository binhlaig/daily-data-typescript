// import mongoose, { Schema, models, model } from "mongoose";

// const DailyNoteItemSchema = new Schema(
//   {
//     dateKey: { type: String, required: true, index: true }, // YYYY-MM-DD (NOT unique)
//     title: { type: String, default: "" },
//     content: { type: String, default: "" },
//     tags: { type: [String], default: [] },
//     mood: { type: String, default: "" },
//     isPinned: { type: Boolean, default: false },
//     time: { type: String, default: "" },
//   },
//   { timestamps: true }
// );

// export const DailyNoteItem =
//   models.DailyNoteItem || model("DailyNoteItem", DailyNoteItemSchema);



import mongoose, { Schema, models, model } from "mongoose";

const DailyNoteItemSchema = new Schema(
  {
    dateKey: { type: String, required: true, index: true }, // "YYYY-MM-DD"
    time: { type: String, default: "" }, // ✅ "HH:mm"
    title: { type: String, default: "" },
    content: { type: String, default: "" },
    tags: { type: [String], default: [] },
    mood: { type: String, default: "" },
    isPinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ✅ speed + sorting
DailyNoteItemSchema.index({ dateKey: 1, isPinned: -1, time: 1, updatedAt: -1 });

export const DailyNoteItem =
  models.DailyNoteItem || model("DailyNoteItem", DailyNoteItemSchema);
