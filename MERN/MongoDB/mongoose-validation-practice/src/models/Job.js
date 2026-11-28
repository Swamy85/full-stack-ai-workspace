import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    // ==========================
    // JOB TITLE
    // ==========================

    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      minlength: [3, "Job title must contain at least 3 characters"],
      maxlength: [100, "Job title cannot exceed 100 characters"]
    },


    // ==========================
    // COMPANY
    // ==========================

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must contain at least 2 characters"]
    },


    // ==========================
    // LOCATION
    // ==========================

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true
    },


    // ==========================
    // SALARY
    // ==========================

    salary: {
      type: Number,
      required: [true, "Salary is required"],

      min: [
        100000,
        "Salary must be at least ₹1,00,000"
      ],

      max: [
        10000000,
        "Salary cannot exceed ₹1,00,00,000"
      ],

      validate: {
        validator: function (value) {
          return value > 0;
        },

        message: "Salary must be greater than 0"
      }
    },


    // ==========================
    // WORK MODE
    // ==========================

    workMode: {
      type: String,
      required: [true, "Work mode is required"],

      enum: {
        values: ["Remote", "Hybrid", "On-site"],
        message: "{VALUE} is not a valid work mode"
      }
    },


    // ==========================
    // JOB TYPE
    // ==========================

    jobType: {
      type: String,

      required: [true, "Job type is required"],

      enum: {
        values: [
          "Full-time",
          "Part-time",
          "Internship",
          "Contract"
        ],

        message: "{VALUE} is not a valid job type"
      }
    },


    // ==========================
    // SKILLS
    // ==========================

    skills: {
      type: [String],

      required: [true, "At least one skill is required"],

      validate: {
        validator: function (skills) {
          return skills.length > 0;
        },

        message: "At least one skill is required"
      }
    },


    // ==========================
    // EXPERIENCE
    // ==========================

    experience: {
      type: Number,

      required: [true, "Experience is required"],

      min: [
        0,
        "Experience cannot be negative"
      ],

      max: [
        40,
        "Experience cannot exceed 40 years"
      ]
    },


    // ==========================
    // CONTACT EMAIL
    // ==========================

    contactEmail: {
      type: String,

      required: [true, "Contact email is required"],

      trim: true,

      lowercase: true,

      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address"
      ]
    },


    // ==========================
    // APPLICATION DEADLINE
    // ==========================

    deadline: {
      type: Date,

      required: [true, "Application deadline is required"],

      validate: {
        validator: function (value) {
          return value > new Date();
        },

        message: "Application deadline must be a future date"
      }
    }
  },

  {
    timestamps: true
  }
);


// Create Model
const Job = mongoose.model("Job", jobSchema);

export default Job;