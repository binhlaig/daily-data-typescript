"use server";
import Income from "../MongoDB/models/Incomes";
import Outcome from "../MongoDB/models/Outcomes";
import Shopes from "../MongoDB/models/Shopes";
import { connectToDB } from "../MongoDB/mongoDB";

export async function fetchIncomes() {
  try {
    connectToDB();
    const users = await Income.find();
    return users;
  } catch (err) {
    console.log(err);
  }
}
export async function fetchOutcomes() {
  try {
    connectToDB();
    const outcomes = await Outcome.find({});
    const totalout = await Outcome.find();
    return {outcomes,totalout};
  } catch (error) {
    console.log(error);
  }
}
export async function fetchShopes() {
  try {
    connectToDB();
    const shopes = await Shopes.find();
    return shopes;
  } catch (err) {
    console.log(err);
  }
}
export async function fetchIncomesTotal(){
  try {
    connectToDB();
    const incomes = await Income.find();
    const total = incomes.reduce((acc, income) => acc + income.amount, 0);
    return total;
  } catch (err) {
    console.log(err);
  }
}

