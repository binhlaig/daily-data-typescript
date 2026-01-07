// import Outcome from "@/lib/MongoDB/models/Outcomes";
// import { connectToDB } from "@/lib/MongoDB/mongoDB";
// import { NextRequest, NextResponse } from "next/server";

// export const DELETE = async (
//   req: NextRequest,
//   { params }: { params: { outcomeId: String } }
// ) => {
//   try {
//     await connectToDB();
//     await Outcome.findByIdAndDelete(params.outcomeId);
//     return new NextResponse("Out Data Deleted", { status: 200 });
//   } catch (err) {
//     console.log("[collectionId_DELETE]", err);
//     return new NextResponse("Internal Server", { status: 500 });
//   }
// };

import Outcome from "@/lib/MongoDB/models/Outcomes";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextRequest, NextResponse } from "next/server";

type Ctx = {
  params: Promise<{ outcomeId: string }>;
};

export async function DELETE(req: NextRequest, { params }: Ctx) {
  try {
    await connectToDB();

    const { outcomeId } = await params; // ✅ Next.js 16 style
    await Outcome.findByIdAndDelete(outcomeId);

    return new NextResponse("Out Data Deleted", { status: 200 });
  } catch (err) {
    console.log("[outcomeId_DELETE]", err);
    return new NextResponse("Internal Server", { status: 500 });
  }
}
