
 // Convert rejected async controller promises into Express errors.
export function asyncHandler(controller) {
  return function wrappedController(req, res, next) {
    Promise.resolve(controller(req, res, next)).catch(next);
  };
}
