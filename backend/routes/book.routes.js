import express from "express"

import { allBooks, bookById, deleteBook, newbook, updateBook } from "../controller/Book.controller.js";

const router = express.Router();


router.route("/books").post(newbook)
router.route("/books").get(allBooks)
router.route("/books/:id").get(bookById)
router.route("/books/:id").put(updateBook)
router.route("/books/:id").delete(deleteBook)


export default router