import Router from "express"
import { allCategory, categoryById, createCategory, DeleteCategory, updateCategory } from "../controller/Category.controller.js";


const router=Router();


router.route("/category").post(createCategory)//
router.route("/category").get(allCategory)//
router.route("/category/:id").get(categoryById)//
router.route("/category/:id").put(updateCategory)
router.route("/category/:id").delete(DeleteCategory)


export default router