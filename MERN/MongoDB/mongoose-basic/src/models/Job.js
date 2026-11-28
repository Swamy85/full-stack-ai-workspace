import mongoose from "mongoose";

// Define the structure and rules for a Job document.
const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        company: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        salary: {
            type: Number,
            required: true,
            min: 0
        },

        workMode: {
            type: String,
            enum: ["Remote", "On-site", "Hybrid"],
            default: "On-site"
        },

        skills: {
            type: [String],
            default: []
        }
    },
    {
        // Automatically creates createdAt and updatedAt.
        timestamps: true
    }
);

// Create the Job model.
const Job = mongoose.model("Job", jobSchema);

export default Job;