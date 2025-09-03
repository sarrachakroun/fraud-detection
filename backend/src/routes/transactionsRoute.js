import express from "express";
import {
  getAllCDRRecords
} from "../controllers/transactionsController.js";

const router = express.Router();

router.get("/", getAllCDRRecords);

export default router;