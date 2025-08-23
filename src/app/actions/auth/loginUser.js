"use server"

import { dbConnect } from "@/lib/dbConnect"

export const loginUser = async (payload) => {
    const userCollection = dbConnect('users');
    const user = await userCollection.findOne({ email: payload.email });
    if (!user) return null;
    return {
    ...user,
    _id: user._id.toString(),
  };
} 