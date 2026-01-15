import mongoose, { mongo } from 'mongoose'

export const connectDB = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_DB_URL);
        console.log("mongodb connected: ", conn.connection.host);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}