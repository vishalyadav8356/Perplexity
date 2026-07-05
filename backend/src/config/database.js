import mongoose from "mongoose";

const connectDB = async ()=>{
    // if (!process.env.MONGO_URI) {
    //     throw new Error("MONGO_URI is not defined. Check src/.env or your environment variables.");
    // }

    const conn = await mongoose.connect(process.env.MONGO_URI)
    // console.log(`MongoDB Connected: ${conn.connection.host}`)
}

export default connectDB