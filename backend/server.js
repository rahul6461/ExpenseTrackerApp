import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"
import Expense from "./models/Expense.js"
import expenseRoutes from "./routes/expense.js"

const PORT=process.env.PORT || 5000
dotenv.config()

const app=express()
app.use(cors())
app.use(express.json())
app.use('/api/expenses', expenseRoutes)

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>{
        console.log(`MongoDB connected`)
        app.listen(PORT,()=>{
            console.log(`Server running on port ${PORT}`)
        });
    })
    .catch((error)=>{
        console.log(`Error connecting to MongoDB: ${error.message}`)
    });