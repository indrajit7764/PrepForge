import express from 'express'
import dotenv from 'dotenv'
import connectDb from './config/connectDb.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import authRouter from './routes/authRoute.js'
import userRouter from './routes/userRoute.js'
import interviewRouter from './routes/interviewRoute.js'
import paymentRouter from './routes/paymentRoute.js'
dotenv.config()



const app = express()
const allowedOrigins = [
    "http://localhost:5173",
    "https://prepforge-client.onrender.com"
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));



app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/interview",interviewRouter)
app.use("/api/payment",paymentRouter)

const PORT = process.env.PORT || 6000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
    connectDb()
})
