import express from "express"
import { body } from 'express-validator';
import { getAllNotes , createNote, updateNote, deleteNote, getNoteById} from "../controllers/notesController.js";
import { protect } from "../middleware/authMiddleware.js";
import validateRequest from '../middleware/validateRequest.js';

const router = express.Router();

router.use(protect); // Protect all note routes

const noteValidation = [
    body('title').notEmpty().withMessage('Title is required').trim(),
    body('content').notEmpty().withMessage('Content is required').trim(),
    validateRequest
];

router.get("/", getAllNotes);  
router.get("/:id", getNoteById);
router.post("/", noteValidation, createNote);
router.put("/:id", noteValidation, updateNote);
router.delete("/:id", deleteNote);

export default router;

