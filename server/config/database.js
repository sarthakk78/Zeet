import mongoose from 'mongoose';


const connectDb = async ()=>{
    try {
        const conn=await mongoose.connect(process.env.MONGO_URI);
        console.log("connected  to MongoDB ⭐")
    } catch (error) {
        console.log('error in connecting to DB' , error.message)
        process.exit(1);
    }
}

export default connectDb;