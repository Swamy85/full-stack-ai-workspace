
import AppError from "../errors/AppError.js";

const validateSchemeId = (req, res, next) => {
  const rawId = req.params.id;

  // Accept only positive whole-number IDs
  if (!/^[1-9]\d*$/.test(rawId)) {
    return next(
      new AppError("Scheme ID must be a positive integer", 400)
    );
  }

  const schemeId = Number(rawId);

  // Prevent numbers outside JavaScript's safe integer range
  if (!Number.isSafeInteger(schemeId)) {
    return next(
      new AppError("Scheme ID is too large", 400)
    );
  }

  // Store validated data for the controller
  req.validated = {
    ...req.validated,
    schemeId
  };

  next();
};

export default validateSchemeId;
