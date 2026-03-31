import { Router } from "express";
import express from "express"
import { allAuthor, newAuthor,authorById, deleteAuthor, updateAuthor } from "../controller/Author.controller.js";

const router= express.Router();

router.route("/authors").post(newAuthor);
router.route("/authors").get(allAuthor)
router.route("/authors/:id").get(authorById)
router.route("/authors/:id").delete(deleteAuthor)
router.route("/authors/:id").put(updateAuthor)


export default router;