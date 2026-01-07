// "use server"
// import Income from "./MongoDB/models/Incomes";
// import { connectToDB } from "./MongoDB/mongoDB";

import Outcome from "./MongoDB/models/Outcomes";
import { connectToDB } from "./MongoDB/mongoDB";

// export const totalOutcometest = async () => {
//     try {

//         await connectToDB();
//         connectToDB()
//         const test = await Income.aggregate(
//             [ {
//                 $group: {
//                     _id: '$month',
//                     total:{ $sum: "$amount" },
//                     }      
//             } ] 
//         );
//         return test;

//     } catch (err) {
//         console.log(err);
//     }
// }

export async function totalOutcometest() {
    try {
      await connectToDB();
      const outcomes = await Outcome.find().lean();
  
      const total = (outcomes ?? []).reduce((acc: number, o: any) => {
        const n = Number(String(o?.amount ?? 0).replace(/[^\d.-]/g, ""));
        return acc + (Number.isFinite(n) ? n : 0);
      }, 0);
  
      return total;
    } catch (e) {
      console.log(e);
      return 0;
    }
  }
  