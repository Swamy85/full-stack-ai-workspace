
import {
  listResources,
  addResource
} from "../services/resourceService.js";

// GET /api/resources
export async function getResources(req, res, next) {
  try {
    const resources = await listResources();

    return res.status(200).json({
      success: true,
      count: resources.length,
      data: resources
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/resources
export async function createResource(req, res, next) {
  try {
    const resource = await addResource(req.body);

    return res.status(201).json({
      success: true,
      message: "Resource created successfully.",
      data: resource
    });
  } catch (error) {
    next(error);
  }
}
