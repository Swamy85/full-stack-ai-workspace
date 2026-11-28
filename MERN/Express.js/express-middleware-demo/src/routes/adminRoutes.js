import express from "express";

import {
    getAdminDashboard
} from "../controllers/adminController.js";

import {
    requireAdmin
} from "../middleware/requireAdmin.js";


const router = express.Router();


// Route-specific middleware
router.get(
    "/dashboard",
    requireAdmin,
    getAdminDashboard
);


export default router;