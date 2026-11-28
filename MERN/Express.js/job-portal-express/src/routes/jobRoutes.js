import express from "express";
import {
    getAllJobs,
    addJob
} from "../controllers/jobController.js";

const router=express.Router();

router.get(
    "/",
    getAllJobs
);
router.post(
    "/",
    addJob
)

export default router;