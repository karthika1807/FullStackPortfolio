
require("dotenv").config();
const mongoose = require("mongoose");

// Project structure in MongoDB
const projectSchema = new mongoose.Schema({
    id: Number,
    title: String,
    description: String,
    technologies: [String]
});

const Project = mongoose.model("Project", projectSchema);

// Your portfolio projects
const projects = [
    {
        id: 1,
        title: "Smart Air Quality Monitoring",
        description: "A smart system that monitors air quality using sensors and explores air quality prediction.",
        technologies: ["Embedded Systems", "Sensors"]
    },
    {
        id: 2,
        title: "Smart Home Security Alarm",
        description: "A sensor-based security system designed to detect activity and provide alerts.",
        technologies: ["IoT", "Embedded Systems"]
    },
    {
        id: 3,
        title: "Virtual Circuit Simulator",
        description: "A Python-based network simulation project exploring admission control and buffer size for bursty traffic.",
        technologies: ["Python", "Computer Networks"]
    }
];

// Connect to MongoDB and insert projects
async function insertProjects() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        // Insert projects into the database
        await Project.insertMany(projects);

        console.log("Projects added to MongoDB successfully!");

    } catch (error) {
        console.error("Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
}

insertProjects();
