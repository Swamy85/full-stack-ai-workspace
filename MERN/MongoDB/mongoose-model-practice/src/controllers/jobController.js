import Job from "../models/Job.js";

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


// GET ALL JOBS
export const getJobs = async (req, res, next) => {
  try {
    const {
      location,
      workMode,
      page = 1,
      limit = 10
    } = req.query;

    // Build filter
    const filter = {};

    if (location) {
      filter.location = location;
    }

    if (workMode) {
      filter.workMode = workMode;
    }

    // Convert pagination values into numbers
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;

    // Get jobs
    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNumber)
      .lean();

    // Count total jobs
    const totalJobs = await Job.countDocuments(filter);

    const totalPages = Math.ceil(totalJobs / limitNumber);

    res.status(200).json({
      success: true,
      count: jobs.length,
      pagination: {
        currentPage: pageNumber,
        limit: limitNumber,
        totalJobs,
        totalPages
      },
      data: jobs
    });

  } catch (error) {
    next(error);
  }
};


// GET SINGLE JOB
export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      data: job
    });

  } catch (error) {
    next(error);
  }
};


// UPDATE JOB
export const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: job
    });

  } catch (error) {
    next(error);
  }
};


// DELETE JOB
export const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
      data: job
    });

  } catch (error) {
    next(error);
  }
};