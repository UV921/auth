
import mongoose from "mongoose"



const connectDB = async ()=>{
    const conn= await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`)
   // console.log(conn)

}

export default connectDB;