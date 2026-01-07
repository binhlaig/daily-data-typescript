// import Income from "@/lib/MongoDB/models/Incomes";
// import { connectToDB } from "@/lib/MongoDB/mongoDB";
// import { NextRequest, NextResponse } from "next/server";

// export const DELETE = async (
//   req: NextRequest,
//   { params }: { params: { incomeId: String } }
// ) => {
//   try {
//     await connectToDB();
//     await Income.findByIdAndDelete(params.incomeId);
//     return new NextResponse("Out Data Deleted", { status: 200 });
//   } catch (err) {
//     console.log("[collectionId_DELETE]", err);
//     return new NextResponse("Internal Server", { status: 500 });
//   }
// };




import Income from "@/lib/MongoDB/models/Incomes";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextRequest, NextResponse } from "next/server";

type Ctx = {
  params: Promise<{ incomeId: string }>;
};

export async function DELETE(req: NextRequest, { params }: Ctx) {
  try {
    await connectToDB();

    const { incomeId } = await params; // ✅ Next.js 16 style
    await Income.findByIdAndDelete(incomeId);

    return new NextResponse("Out Data Deleted", { status: 200 });
  } catch (err) {
    console.log("[incomeId_DELETE]", err);
    return new NextResponse("Internal Server", { status: 500 });
  }
}
