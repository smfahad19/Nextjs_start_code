import mongoose from "mongoose";

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URI!);
        mongoose.connection.on('connected', () => {
            console.log("Mongodb Connected successfully");
        })

        mongoose.connection.on('error', (err) => {
            console.log("Mongodb Connection error please make sure mongodb is connected", err.message);
            process.exit();
        })

    } catch (error) {
        console.log(error);
    }
}