import express from "express"
import userRoute from "./routes/userRoute.js"
import transactRoute from "./routes/transactionRoute.js"
import dotenv from "dotenv"
import mongoose from "mongoose"
import { globalErrorHandler } from "./middleware/errorHandler.js"
import { logger } from "./middleware/logger.js"
dotenv.config()
const app = express()

app.use(express.json())
app.use(logger)
app.use("/api/v1/user",userRoute)
app.use("/api/v1/transact",transactRoute)
app.get("/health",(req,res)=>{
    res.status(200).json({message:"App Service running"})
})

app.use(globalErrorHandler);
mongoose.connect(process.env.MONGO_URI)
.then(app.listen(3000,()=>{
    console.log("DB connected")
    console.log("App is listening at 3000 port")
}))
.catch((err) => console.error("Error starting up:", err));