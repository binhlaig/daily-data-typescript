// import { auth } from "@/lib/auth";
// import Order from "@/lib/MongoDB/models/Order";
// import { connectToDB } from "@/lib/MongoDB/mongoDB";
// import { headers } from "next/headers";
// import { NextRequest, NextResponse } from "next/server";


// export async function POST(req: NextRequest) {
//     try {
//         const { cartItems, customer } = await req.json();
//         const session = await auth.api.getSession({ headers: headers() });

//         const customerInfo = {
//             userId: session?.user.id,
//             username: session?.user.name,
//         }

//         connectToDB();
//         const newOrder = new Order({
//             customerClerkId: customerInfo.userId,
//             username: customerInfo.username,
//             cart: cartItems,
//         });
//         await newOrder.save();

//     } catch (err) {
//         console.log("[ORDER_ERROR_POST]", err);
//         return new NextResponse("Internal Server Fail", { status: 500 });
//     }

// }



import { auth } from "@/lib/auth";
import Order from "@/lib/MongoDB/models/Order";
import { connectToDB } from "@/lib/MongoDB/mongoDB";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { cartItems, customer } = await req.json();

    // ✅ Next.js 16: headers() is async (Promise)
    const h = await headers();

    // ✅ better-auth expects HeadersInit
    const session = await auth.api.getSession({
      headers: Object.fromEntries(h.entries()),
    });

    const customerInfo = {
      userId: session?.user?.id,
      username: session?.user?.name,
    };

    await connectToDB(); // ✅ don't forget await

    const newOrder = new Order({
      customerClerkId: customerInfo.userId,
      username: customerInfo.username,
      cart: cartItems,
    });

    await newOrder.save();

    // ✅ return success response
    return NextResponse.json(
      { ok: true, orderId: newOrder._id },
      { status: 201 }
    );
  } catch (err) {
    console.log("[ORDER_ERROR_POST]", err);
    return new NextResponse("Internal Server Fail", { status: 500 });
  }
}
