
import express from "express";

import {
    getAllBooks,
    getBookById,
    addBook,
    deleteBook,
    updateBook
} from "../controllers/book_controller.js";

const router = express.Router();

// Afficher tous les livres et ajouter un livre
router.route("/")
    .get(getAllBooks)
    .post(addBook);

// Rechercher, modifier et supprimer un livre
router.route("/:id")
    .get(getBookById)
    .put(updateBook)
    .delete(deleteBook);

export default router;
