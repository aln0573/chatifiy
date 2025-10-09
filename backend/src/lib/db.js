import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        const { MONGO_URL } = process.env
        if(!MONGO_URL) throw new Error("MONGO_URL is not working")

        const connect = await mongoose.connect(MONGO_URL)
        console.log("MongoDb Connected Successfully", connect.connection.host);

    } catch (error) {
        console.error("Error Connecting MongoDb", error.message);
        process.exit(1)
    }
}