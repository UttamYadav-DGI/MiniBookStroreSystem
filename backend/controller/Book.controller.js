
import { Book } from "../models/book.models.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";

const newbook=AsyncHandler(async(req ,res)=>{

    const {title,author,category}=req.body;

    if(!title || !author || !category){
        return res.status(400).json({message:"all credenital needed"},)
    }

    const book=await Book.create({
        title,author,category
    })

    res.status(200).json({message:"book created successfully",data:book})
})

const allBooks=AsyncHandler(async(req ,res)=>{
    
    const book=await Book.find()

    res.status(200).json({message:"book fetch successfully",data:book})
})

const bookById=AsyncHandler(async(req ,res)=>{

    const {id}=req.params;

    const book=await Book.findById(id);
    
    res.status(200).json({message:"book by id",data:book})
})

const updateBook=AsyncHandler(async(req,res)=>{
    const {id}=req.params;
    const {title,author,category}=req.body
    const book=await Book.findByIdAndUpdate(
        id,
        {
            title:title,
            author:author,
            category:category
        },{
            new:true
        }
    )
    res.status(200).json({message:"updated",data:book})
})

const deleteBook=AsyncHandler(async(req,res)=>{
    const {id}=req.params;

    await Book.findByIdAndDelete(id);

    res.status(200).json({message:"book dlete succesuly"})
});

export {newbook,updateBook,deleteBook,bookById,allBooks}