import express from "express";
const app = express()

import connectDB from "./database/mongodb.js";
import router from "./routes/userRoutes.js";
import marksRouter from "./routes/marksRoute.js";
import cors from 'cors'

 
app.use(cors({
  origin: 'http://localhost:5173',  
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true 
}));

app.use(express.json())

app.use(router)
app.use(marksRouter)
connectDB()

const port = 3000 


app.get('/', (req,res)=>{
    res.send("<h1>welcome to backend</h1>")
})


app.listen(port, ()=>{
    console.log('server has started at port : ', port)
}) 