import express from "express";
import { createNote, getNoteById, deleteNote, getAllNotes, updateNote } from "../controllers/notesController.js";
import rateLimit from "../middleware/rateLimiter.js";

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", rateLimit, createNote);
router.put("/:id", rateLimit, updateNote);
router.delete("/:id", rateLimit, deleteNote);

export default router;
