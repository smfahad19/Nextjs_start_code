import { getDataFromToken } from "@/src/helpers/getDataFromToken";

import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { connect } from "@/src/app/dbConfig/dbConfig";

await connect()

// src/app/api/users/me/route.ts
export async function GET(request: NextRequest) {
    try {
        const userId = await getDataFromToken(request);
        const user = await User.findOne({ _id: userId }).select("-password");

        if (!user) {
            return NextResponse.json({ error: "User does not exist" }, { status: 404 });
        }

        return NextResponse.json({ message: "user found", data: user });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}