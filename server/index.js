import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDb from './config/database.js';
import errorHandler from './middleware/errorHandler.js'
import authRoute from './routes/authRoute.js'


dotenv.config();

const app=express();
const PORT=process.env.PORT;
const corsOption={
        origin:process.env.CLIENT_URL,
        credentials :true
}
app.use(cors(corsOption));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

connectDb();


app.get("/api/health", (req , res) => {
    res.json({
        status:'OK',
        message:"LIVE CLASS",
        timeStamp: new Date().toISOString()
    })

})


app.use('/api/auth' , authRoute)
app.use(errorHandler)




app.listen(PORT, ()=>{
    console.log(`LISTENING ON PORT  ${PORT}` )
})