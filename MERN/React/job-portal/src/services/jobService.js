const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Hyderabad",
    salary: "₹5 - ₹8 LPA",
    experience: "0-2 years",
    type: "Full Time",
    skills: ["React", "JavaScript", "CSS"]
  },

  {
    id: 2,
    title: "Java Developer",
    company: "CodeWorks India",
    location: "Bengaluru",
    salary: "₹6 - ₹10 LPA",
    experience: "0-2 years",
    type: "Full Time",
    skills: ["Java", "Spring Boot", "SQL"]
  },

  {
    id: 3,
    title: "MERN Stack Developer",
    company: "WebSphere Technologies",
    location: "Hyderabad",
    salary: "₹6 - ₹12 LPA",
    experience: "1-3 years",
    type: "Full Time",
    skills: ["MongoDB", "Express", "React", "Node.js"]
  },

  {
    id: 4,
    title: "Software Engineer",
    company: "Innovate Labs",
    location: "Pune",
    salary: "₹7 - ₹11 LPA",
    experience: "0-2 years",
    type: "Full Time",
    skills: ["Java", "DSA", "Git"]
  },

  {
    id: 5,
    title: "React Developer",
    company: "DigitalWorks",
    location: "Remote",
    salary: "₹5 - ₹9 LPA",
    experience: "1-2 years",
    type: "Remote",
    skills: ["React", "Redux", "JavaScript"]
  },

  {
    id: 6,
    title: "Backend Developer",
    company: "CloudTech",
    location: "Chennai",
    salary: "₹7 - ₹12 LPA",
    experience: "1-3 years",
    type: "Full Time",
    skills: ["Node.js", "Express", "MongoDB"]
  }
];

// Simulate API delay
function delay(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, 700);
  });
}

// GET all jobs
export async function getJobs() {
  return delay(jobs);
}

// GET single job
export async function getJobById(jobId) {
  const job = jobs.find(
    (item) => item.id === Number(jobId)
  );

  if (!job) {
    throw new Error("Job not found.");
  }

  return delay(job);
}

// POST application
export async function applyForJob(application) {
  const applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
  );

  const newApplication = {
    id: Date.now(),
    ...application,
    status: "Applied",
    appliedAt: new Date().toISOString()
  };

  applications.push(newApplication);

  localStorage.setItem(
    "applications",
    JSON.stringify(applications)
  );

  return delay(newApplication);
}

// GET applications
export async function getApplications() {
  const applications = JSON.parse(
    localStorage.getItem("applications") || "[]"
  );

  return delay(applications);
}

// DELETE saved job
export async function removeSavedJob(jobId) {
  const savedJobs = JSON.parse(
    localStorage.getItem("savedJobs") || "[]"
  );

  const updatedJobs = savedJobs.filter(
    (id) => id !== Number(jobId)
  );

  localStorage.setItem(
    "savedJobs",
    JSON.stringify(updatedJobs)
  );

  return delay(true);
}