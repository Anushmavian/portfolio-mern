// server/index.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();
console.log("🚀 Loaded index.js at", new Date().toISOString());

const connectDB = require("./config/db");
const Project = require("./models/Project");
const Experience = require("./models/Experience");

const app = express();

// ✅ Connect to MongoDB
connectDB();

// ✅ Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // Vite frontend
    credentials: true,
  })
);
app.use(express.json());
app.use(morgan("dev"));

// ✅ Root route (optional, just so / shows something)
app.get("/", (req, res) => {
  res.json({ message: "Portfolio API root. Try /api/health" });
});

// ✅ Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API is running" });
});

// ✅ ONE-TIME seed route (DEV ONLY) - Projects
// Call POST /api/dev/seed-projects once to insert projects into MongoDB
app.post("/api/dev/seed-projects", async (req, res) => {
  try {
    const count = await Project.countDocuments();
    if (count > 0) {
      return res.status(400).json({ message: "Projects already seeded" });
    }

    const sampleProjects = [
      {
        title: "Academic Platform",
        role: "Full Stack Developer",
        company: "Sai Academy Ltd",
        period: "2025 – Present",
        techStack: [
          "React",
          "Redux Toolkit",
          "Node.js",
          "Express",
          "MongoDB",
          "JWT",
        ],
        summary:
          "End-to-end academic platform with authentication, dashboards, and role-based access.",
      },
      {
        title: "E-commerce · Look Fantastic",
        role: "Frontend Developer",
        company: "Adison Info / The Hut Group",
        period: "2023 – 2024",
        techStack: ["React", "TypeScript", "Redux", "REST APIs"],
        summary:
          "Feature development and UI improvements for a high-traffic e-commerce storefront.",
      },
      {
        title: "Order Management System",
        role: "Backend / Full Stack Developer",
        company: "Banana Apps / Narmans",
        period: "2022 – 2023",
        techStack: ["Node.js", "Express", "MySQL", "REST APIs"],
        summary:
          "APIs for managing orders, inventory, and customer data in a custom OMS.",
      },
    ];

    const created = await Project.insertMany(sampleProjects);

    res.status(201).json({
      message: `Seeded ${created.length} projects`,
      projects: created,
    });
  } catch (error) {
    console.error("Seed projects error:", error);
    res.status(500).json({ message: "Failed to seed projects" });
  }
});

// ✅ Projects route — reads from MongoDB
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error("Get projects error:", error);
    res.status(500).json({ message: "Failed to fetch projects" });
  }
});

// ✅ ONE-TIME seed route (DEV ONLY) - Experience
// Call POST /api/dev/seed-experience once to insert experience into MongoDB
app.post("/api/dev/seed-experience", async (req, res) => {
  console.log("➡️  Hit /api/dev/seed-experience");
  try {
    const count = await Experience.countDocuments();
    if (count > 0) {
      return res.status(400).json({ message: "Experience already seeded" });
    }

    const sampleExperience = [
      {
        company: "Sai Academy Ltd (Multiple clients)",
        role: "Full Stack Developer",
        period: "09/2025 – Present",
        location: "UK (Remote)",
        techStack: [
          "React",
          "Redux Toolkit",
          "TypeScript",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Mongoose",
          "JWT",
          "Axios",
          "Jest",
          "Tailwind",
          "GitHub Actions",
          "Heroku",
          "Vercel",
        ],
        highlights: [
          "Designed and built responsive academic platform UIs for students, teachers and admins using React, Tailwind and Redux Toolkit.",
          "Developed RESTful APIs with Node.js and Express for student data, attendance, assignments and document handling.",
          "Implemented role-based access control and JWT authentication for secure multi-role workflows.",
        ],
      },
      {
        company: "Adison Info Ltd · Client: The Hut Group (Look Fantastic)",
        role: "Full Stack / Frontend Developer",
        period: "08/2023 – 08/2025",
        location: "Remote",
        techStack: [
          "React",
          "Redux",
          "TypeScript",
          "JavaScript ES6",
          "HTML5",
          "CSS3",
          "Bootstrap",
          "Node.js",
          "Express.js",
          "MySQL",
          "REST APIs",
          "Jest",
          "Git",
          "GitHub",
          "Heroku",
          "MongoDB Atlas",
        ],
        highlights: [
          "Developed and maintained responsive user interfaces for high-traffic e-commerce (Look Fantastic).",
          "Built and consumed RESTful APIs with Node.js and Express, integrating MySQL for legacy data.",
          "Collaborated with QA to implement unit and integration tests and support CI/CD releases.",
        ],
      },
      {
        company: "Banana Apps Ltd · Client: Narmans Ltd – Sainsbury",
        role: "Full Stack Developer",
        period: "05/2022 – 07/2023",
        location: "Remote",
        techStack: [
          "React",
          "Redux",
          "TypeScript",
          "JavaScript ES6",
          "HTML5",
          "CSS3",
          "Bootstrap",
          "Node.js",
          "Express.js",
          "MySQL",
          "REST APIs",
          "Git",
          "GitHub",
          "Heroku",
          "MongoDB Atlas",
        ],
        highlights: [
          "Built Narmans Order Management System front-end using React and Redux for order, inventory and workflow views.",
          "Developed RESTful APIs in Node.js/Express integrating with MySQL for order, customer and product data.",
          "Worked closely with QA and product owners to implement features and resolve issues in production.",
        ],
      },
      {
        company: "Edstem Technologies Pvt Ltd (Multiple clients)",
        role: "Backend Developer",
        period: "01/2021 – 03/2022",
        location: "India (Remote)",
        techStack: [
          "Python",
          "Flask",
          "REST APIs",
          "MongoDB",
          "Docker",
          "AWS",
          "Git",
          "GitHub",
          "Postman",
          "Agile/Scrum",
        ],
        highlights: [
          "Developed scalable backend services using Python and Flask for multiple client applications.",
          "Designed and implemented secure RESTful APIs with proper validation and error handling.",
          "Optimised MongoDB schemas and queries and containerised services using Docker for reliable deployments.",
        ],
      },
      {
        company: "Opzet Solutions Pvt Ltd (Multiple clients)",
        role: "Backend Developer",
        period: "10/2019 – 12/2020",
        location: "India",
        techStack: [
          "Python",
          "Flask",
          "REST APIs",
          "MongoDB",
          "Docker (basic)",
          "Linux/CLI",
          "Git",
          "Postman",
          "AWS",
          "Agile/Scrum",
        ],
        highlights: [
          "Developed and maintained backend modules using Python and Flask for internal business applications.",
          "Implemented RESTful APIs and integrated with internal systems to automate operational workflows.",
          "Improved performance and reliability through debugging, performance tuning and unit testing.",
        ],
      },
    ];

    const created = await Experience.insertMany(sampleExperience);

    res.status(201).json({
      message: `Seeded ${created.length} experience entries`,
      experience: created,
    });
  } catch (error) {
    console.error("Seed experience error:", error);
    res.status(500).json({ message: "Failed to seed experience" });
  }
});

// ✅ Experience route — reads from MongoDB
app.get("/api/experience", async (req, res) => {
  try {
    const experiences = await Experience.find().sort({ createdAt: -1 });
    res.json(experiences);
  } catch (error) {
    console.error("Get experience error:", error);
    res.status(500).json({ message: "Failed to fetch experience" });
  }
});

// ❗ 404 fallback — MUST be last
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
