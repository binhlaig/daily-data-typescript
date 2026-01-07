import Income from "@/lib/MongoDB/models/Incomes";
import { connectToDB } from "@/lib/MongoDB/mongoDB";


export const deleteIncome = async (formdata: FormData) => {
    const  {id } = Object.fromEntries(formdata);
    try {
      connectToDB();
      await Income.findOneAndDelete({id})
    } catch (err) {
      console.log(err);
      throw new Error("Failed to delete Income!");
    }
  
  };