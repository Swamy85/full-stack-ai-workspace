import {
    EventEmitter
} from "node:events";

// Create an event emitter
const jobEvents = new EventEmitter();

// Listener 1:
// Log whenever a job is created
jobEvents.on(
    "jobCreated",
    (job) => {

        console.log(
            `[EVENT] Job created: ${job.title}`
        );

    }
);

// Listener 2:
// Simulate sending notification
jobEvents.on(
    "jobCreated",
    (job) => {

        console.log(
            `[EVENT] Notification sent for: ${job.company}`
        );

    }
);

// Listener 3:
// Simulate analytics
jobEvents.on(
    "jobCreated",
    (job) => {

        console.log(
            `[EVENT] Analytics updated for Job ID: ${job.id}`
        );

    }
);

export default jobEvents;