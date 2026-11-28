
import AppError from "../errors/AppError.js";

import {
    fetchAllSchemes
} from "../services/schemeService.js";

export const getAllSchemes = (req, res) => {

    const schemes = fetchAllSchemes();

    res.status(200).json({
        success: true,
        message: "Schemes retrieved successfully",
        count: schemes.length,
        data: schemes
    });

};

export const getSchemeById = (req, res, next) => {
  const { schemeId } = req.validated;

  // Database lookup will be implemented later.
  return next(new AppError("Scheme not found", 404));
};

export const testError = (req, res, next) => {
    next(new AppError("Something went wrong", 500));
};
