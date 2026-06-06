import express from "express";
import { addSlot, getSlots } from "../controllers/parkingSlotController.js";

const router = express.Router();

router.post("/", addSlot);
router.get("/", getSlots);

export default router;