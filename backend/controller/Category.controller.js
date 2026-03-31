
import { Book } from "../models/book.models.js";
import { Category } from "../models/Category.models.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";


const createCategory=AsyncHandler(async(req ,res)=>{

    const {name}=req.body

    const createdCategory=await Category.create({
        name
    })

res.status(201).json({
  success: true,
  message: "Category created successfully",
  data: createdCategory
});});

const allCategory=AsyncHandler(async(req,res)=>{
    
    const category=await Category.find()
    res.json(category)
})

const categoryById=AsyncHandler(async(req ,res)=>{
    const {id}=req.params
    const category=await Category.findById(id);
    const book=await Book.find({_id:id});

    res.json({category,book})
})

const updateCategory=AsyncHandler(async(req ,res)=>{
    const {id}=req.params
    const {name}=req.body;

    const newCate=await Category.findByIdAndUpdate(
        id,
        {name:name},
        {new:true}
    )
    res.status(200).json({message:"update category successfully",data:newCate})
})
const DeleteCategory = AsyncHandler(async (req, res) => {
  const { id } = req.params;

  const books = await Book.find({ category: id });

  // If books exist → don't delete
  if (books.length > 0) {
    return res.status(400).json({
      message: "Cannot delete category, books are linked to it",
    });
  }

  const category = await Category.findByIdAndDelete(id);

  if (!category) {
    return res.status(404).json({
      message: "Category not found",
    });
  }

  // ✅ success response
  res.status(200).json({
    success: true,
    message: "Category deleted successfully",
  });
});

export {createCategory,updateCategory,categoryById,DeleteCategory,allCategory}