import {
  createFeedback,
  listFeedback
} from "../services/feedbackService.js";

// Handle POST /api/feedback.
export async function submitFeedback(req, res, next) {
  try {
    const feedback = await createFeedback(req.body);

    // 201 means a new resource was created successfully.
    return res.status(201).json({
      success: true,
      message: "Feedback submitted successfully.",
      data: feedback
    });
  } catch (error) {
    next(error);
  }
}

// Handle GET /api/feedback.
export async function getFeedback(req, res, next) {
  try {
    const feedback = await listFeedback();

    return res.status(200).json({
      success: true,
      count: feedback.length,
      data: feedback
    });
  } catch (error) {
    next(error);
  }
}