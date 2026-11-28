import express from "express";

import {
    getUsers,
    createUser
} from "../controllers/userController.js";


const router = express.Router();


// GET /users
router.get("/", getUsers);


// POST /users
router.post("/", createUser);


export default router;