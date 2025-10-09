import mongoose from "mongoose";

export const connectDB = async() => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URL)
        console.log("MongoDb Connected Successfully", connect.connection.host);
    } catch (error) {
        console.error("Error Connecting MongoDb", error.message);
        process.exit(1)
    }
}