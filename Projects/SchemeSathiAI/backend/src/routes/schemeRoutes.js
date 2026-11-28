import express from "express";
import {
    getAllSchemes,
    getSchemeById,
    testError
} from "../controllers/schemeController.js"

import validateSchemeId from "../middleware/validateSchemeId.js";

// create router instance
const router=express.Router();

//get all schemes
router.get("/",getAllSchemes);

//roure error test
router.get("/test/error",testError);

//get scheme by id
router.get("/:id",validateSchemeId,getSchemeById);


export default router;