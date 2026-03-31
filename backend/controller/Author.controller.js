import { Author } from "../models/Author.models.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { Book } from "../models/book.models.js";
const newAuthor=AsyncHandler(async(req,res)=>{

    const {name}=req.body;

    if(!name){
        res.status(400).json({message:"name is required"})
    }

    const author=await Author.create({
        name
    })

    res.status(200).json({message:"author creation successfully",author})
    
});

const allAuthor=AsyncHandler(async(req,res)=>{

    const author=await Author.find();

    res.status(200).json({message:"all author ",author})

})

const authorById=AsyncHandler(async(req,res)=>{
    const {id}=req.params

    const author=await Author.findById(id);

    const book=await Book.find({_id:id});

    res.status(200).json({message:"auhtor with corresponding book",data:author,book})
});

const updateAuthor=AsyncHandler(async(req ,res)=>{
    
    const {id}=req.params
    const {name}=req.body

    // const book=await Book.findById({_id:id})

    const updatedAuthor=await Author.findByIdAndUpdate(
        id,
        {
            name:name
        }
    )
    res.status(200).json({message:"author update successfully",updatedAuthor})
})

const deleteAuthor=AsyncHandler(async(req,res)=>{

        const {id}=req.params;

        const book=await Book.find({author:id});

        
        if(book.length>0){
            
            res.status(400).json({message:"author have  book "});
        }
        const  auth=await Author.findByIdAndDelete(id)

        if (!auth) {
        return res.status(404).json({
        message: "auth not found",
        });
  }

  // ✅ success response
  res.status(200).json({
    success: true,
    message: "author deleted successfully",
  });

})

export {newAuthor,updateAuthor,deleteAuthor,allAuthor,authorById}