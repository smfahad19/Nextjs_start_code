import { connect } from "@/src/app/dbConfig/dbConfig"
import User from "@/src/models/userModel.js"
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken"

await connect();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email, password } = reqBody;

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ error: "user does'nt exist" }, { status: 400 })
        }
        const isMatched = await bcryptjs.compare(password, user.password);

        if (!isMatched) {
            return NextResponse.json(
                { error: "Invalid password", }, { status: 401 }
            )
        }
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email
        }

        const token = await jwt.sign(tokenData, process.env.TOKEN_SECRET!, { expiresIn: "1h" })



        const response = NextResponse.json(
            { message: "Login Successfully", success: true}
        );

        response.cookies.set("token", token , {
            httpOnly: true,
        })
        return response;

    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 })
    }
}