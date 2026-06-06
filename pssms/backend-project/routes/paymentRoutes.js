import express from "express";
import { getPayments, getDailyReport } from "../controllers/paymentController.js";

const router = express.Router();

router.get("/", getPayments);
router.get("/daily-report", getDailyReport);

export default router;