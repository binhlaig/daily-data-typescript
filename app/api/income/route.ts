import Income from "@/lib/MongoDB/models/Incomes";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { NextRequest, NextResponse } from "next/server";

export const GET = async () => {
  try {
    connectToDB();
    const income = await Income.find().sort({ createdAt: "desc" });
    return NextResponse.json(income, { status: 200 });
  } catch (err) {
    console.log("[Out_Data_GET]", err);
    return new NextResponse("Internal Server Fail", { status: 500 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    connectToDB();
    const {date, month,amount,compamy,notice}= await req.json();
    const newIncome = await Income.create({
      date,
      month,
      amount,
      compamy,
      notice
    });
    await newIncome.save();

    return NextResponse.json(newIncome,{status:200});

  } catch (err) {
    console.log("[In_Data_POST]", err);
    return new NextResponse("Internal Server Fail", { status: 500 });
  }
};

