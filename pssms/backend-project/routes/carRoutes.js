import express from "express";
import { addCar, getCars } from "../controllers/carController.js";

const router = express.Router();

router.post("/", addCar);
router.get("/", getCars);

export default router;