import express from "express";

import {
    getProfile
} from "../controllers/userController.js";

import {
    fakeAuth
} from "../middleware/fakeAuth.js";


const router = express.Router();


// Protected profile
router.get(
    "/profile",
    fakeAuth,
    getProfile
);


export default router;