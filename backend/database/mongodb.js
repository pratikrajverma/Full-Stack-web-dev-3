import mongoose from "mongoose";

import dotenv from 'dotenv'
dotenv.config()

const connectDB = async ()=>{
    try {
        // await mongoose.connect('mongodb://localhost:27017/RoboticsAuth')
        await mongoose.connect(process.env.MongodbUrl)

        console.log('mongodb database connected successfully....')

    } catch (error) {
        console.log(error)
        console.log('failed to connect to database')
    } 
}


export default connectDB