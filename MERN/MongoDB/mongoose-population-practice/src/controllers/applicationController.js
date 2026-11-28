import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

// CREATE USER
export const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// CREATE JOB
export const createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);

    res.status(201).json({
      success: true,
      data: job
    });
  } catch (error) {
    next(error);
  }
};

// CREATE APPLICATION
export const createApplication = async (req, res, next) => {
  try {
    const { userId, jobId } = req.body;

    // Confirm the referenced documents exist
    const userExists = await User.exists({ _id: userId });
    const jobExists = await Job.exists({ _id: jobId });

    if (!userExists || !jobExists) {
      return res.status(404).json({
        success: false,
        message: !userExists ? "User not found" : "Job not found"
      });
    }

    const application = await Application.create({
      user: userId,
      job: jobId
    });

    // Return user and job details in the creation response
    await application.populate([
      { path: "user", select: "name email" },
      { path: "job", select: "title company location" }
    ]);

    res.status(201).json({
      success: true,
      message: "Application created",
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL APPLICATIONS WITH POPULATION
export const getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find()
      .sort({ createdAt: -1 })
      .populate("user", "name email")
      .populate("job", "title company location");

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};

// GET ONE APPLICATION WITH POPULATION
export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate("user", "name email")
      .populate("job", "title company location");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};