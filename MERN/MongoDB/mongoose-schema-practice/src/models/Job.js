import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        // Job title
        title: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
            minlength: [3, "Job title must contain at least 3 characters"],
            maxlength: [100, "Job title cannot exceed 100 characters"]
        },

        // Company name
        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true
        },

        // Job location
        location: {
            type: String,
            required: [true, "Location is required"],
            trim: true
        },

        // Annual salary
        salary: {
            type: Number,
            required: [true, "Salary is required"],
            min: [0, "Salary cannot be negative"]
        },

        // Work mode
        workMode: {
            type: String,
            enum: {
                values: ["Remote", "On-site", "Hybrid"],
                message: "Invalid work mode"
            },
            default: "On-site"
        },

        // Employment type
        jobType: {
            type: String,
            enum: {
                values: ["Full-time", "Part-time", "Internship", "Contract"],
                message: "Invalid job type"
            },
            default: "Full-time"
        },

        // Required technical skills
        skills: {
            type: [String],
            default: []
        },

        // Required experience
        experience: {
            type: Number,
            min: [0, "Experience cannot be negative"],
            default: 0
        },

        // Application deadline
        deadline: {
            type: Date,
            required: true
        },

        // Embedded company information
        companyDetails: {
            website: {
                type: String,
                trim: true
            },

            employeeCount: {
                type: Number,
                min: 1
            }
        }
    },
    {
        // Automatically creates createdAt and updatedAt.
        timestamps: true
    }
);

// Create the Mongoose model.
const Job = mongoose.model("Job", jobSchema);

export default Job;