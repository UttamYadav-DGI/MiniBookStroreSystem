import mongoose, { Schema } from "mongoose";

const AuthorSchema=new Schema({
    name:{
        type:String,
        required:true,
        lowercase:true
    }
})

export const Author=mongoose.model("Author",AuthorSchema)