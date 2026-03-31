import mongoose, { Schema } from "mongoose";

const bookSchema=new mongoose.Schema({

    title:{
        type:String,
        required:true
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"Author"
    },
    category:{
        type:Schema.Types.ObjectId,
        ref:"Category"
    }
})

export const Book=mongoose.model("Books",bookSchema)
