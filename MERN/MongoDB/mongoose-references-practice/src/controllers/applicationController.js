import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

// CREATE USER
export const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({
      success: true,
      message: "User created successfully",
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
      message: "Job created successfully",
      data: job
    });
  } catch (error) {
    next(error);
  }
};

// CREATE APPLICATION USING REFERENCES
export const createApplication = async (req, res, next) => {
  try {
    const { userId, jobId } = req.body;

    if (!userId || !jobId) {
      return res.status(400).json({
        success: false,
        message: "Please provide both userId and jobId"
      });
    }

    // Check whether referenced user exists
    const userExists = await User.exists({ _id: userId });
    if (!userExists) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Check whether referenced job exists
    const jobExists = await Job.exists({ _id: jobId });
    if (!jobExists) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    // Create Application
    const application = await Application.create({
      user: userId,
      job: jobId
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL APPLICATIONS
export const getApplications = async (req, res, next) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};