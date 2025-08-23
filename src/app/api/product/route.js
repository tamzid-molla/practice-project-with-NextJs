import { dbConnect } from "@/lib/dbConnect";

export async function POST(req) {
  try {
    const product = await req.json();
    const result = await dbConnect("products").insertOne(product);
    return new Response(JSON.stringify({ success: true, data: result }), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}