"use server";

import Income from "@/lib/MongoDB/models/Incomes";
import Outcome from "@/lib/MongoDB/models/Outcomes";
import Shopes from "@/lib/MongoDB/models/Shopes";
import { connectToDB } from "@/lib/MongoDB/mongoDB";



export async function fetchIncomes() {
  try {
    await connectToDB();
    const incomes = await Income.find().lean(); // ✅ important
    return incomes ?? [];
  } catch (err) {
    console.log(err);
    return [];
  }
}

export async function fetchOutcomes() {
  try {
    await connectToDB();
    const outcomes = await Outcome.find().lean(); // ✅ important
    return outcomes ?? [];
  } catch (err) {
    console.log(err);
    return [];
  }
}

export async function fetchShopes() {
  try {
    await connectToDB();
    const shopes = await Shopes.find().lean(); // ✅ important
    return shopes ?? [];
  } catch (err) {
    console.log(err);
    return [];
  }
}
