import {configDotenv} from "dotenv"

import mongoose from "mongoose"


configDotenv();

const ConnectDb=async()=>{
    try{
        const connectionInstance=await mongoose.connect(process.env.MONGODB_URI);
        
        console.log("database connect at mongodbConnection",connectionInstance.connection.host);
    }
    catch(error){
        console.log("something went wrong while connecting db",error)
    }
}

export  {ConnectDb}