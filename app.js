import express from "express"
import userRoute from "./routes/userRoute.js"
import transactRoute from "./routes/transactionRoute.js"
import dotenv from "dotenv"
import mongoose from "mongoose"
dotenv.config()
const app = express()

app.use(express.json())


app.use("/api/v1/user",userRoute)
app.use("/api/v1/transact",transactRoute)
app.get("/health",(req,res)=>{
    res.status(200).json({message:"App Service running"})
})


mongoose.connect(process.env.MONGO_URI)
.then(app.listen(3000,()=>{
    console.log("DB connected")
    console.log("App is listening at 3000 port")
}))
.catch((err) => console.error("Error starting up:", err));