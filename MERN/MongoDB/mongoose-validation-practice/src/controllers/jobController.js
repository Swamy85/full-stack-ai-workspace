import Job from "../models/Job.js";


// ==========================================
// CREATE JOB
// ==========================================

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


// ==========================================
// GET ALL JOBS
// ==========================================

export const getJobs = async (req, res, next) => {
  try {

    const jobs = await Job.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });

  } catch (error) {
    next(error);
  }
};


// ==========================================
// UPDATE JOB
// ==========================================

export const updateJob = async (req, res, next) => {
  try {

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,

        // ⭐ Important
        // Run Mongoose validators during update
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


// ==========================================
// DELETE JOB
// ==========================================

export const deleteJob = async (req, res, next) => {
  try {

    const job = await Job.findByIdAndDelete(
      req.params.id
    );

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