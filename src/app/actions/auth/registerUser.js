"use server"

import { dbConnect } from "@/lib/dbConnect"

export const register = async(payload) => {
    const usersCollection = dbConnect("users");
    const user = await usersCollection.findOne({ email: payload.email });
    if (user) return { message: "User already exist" };
    if (!user) {
        const res = await usersCollection.insertOne(payload);
        const result = {acknowledged:res.acknowledged,insertedId:res.insertedId.toString("")}
        return result
    }
}