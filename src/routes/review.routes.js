import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import { removeReview } from "../controllers/review.controller.js";

const router = express.Router();

router.delete("/:id", authMiddleware, removeReview);

export default router;
