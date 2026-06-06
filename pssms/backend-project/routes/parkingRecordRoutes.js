import express from "express";
import { carEntry, carExit, getRecords, deleteRecord } from "../controllers/parkingRecordController.js";

const router = express.Router();

router.post("/", carEntry);
router.put("/:id", carExit);
router.get("/", getRecords);
router.delete("/:id", deleteRecord);

export default router;