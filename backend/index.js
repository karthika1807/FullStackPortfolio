
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Render provides its own PORT; locally we use 3000
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ================= PROJECT SCHEMA =================

const projectSchema = new mongoose.Schema({
    id: Number,
    title: String,
    description: String,
    technologies: [String]
});

const Project = mongoose.model("Project", projectSchema);

// ================= CONTACT SCHEMA =================

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Contact = mongoose.model("Contact", contactSchema);

// ================= HOME ROUTE =================

app.get("/", (req, res) => {
    res.send("Welcome to Karthika's Portfolio Backend!");
});

// ================= PROJECT GET API =================

app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching projects"
        });
    }
});

// ================= PROJECT POST API =================

app.post("/api/projects", async (req, res) => {
    try {
        const newProject = new Project({
            id: req.body.id,
            title: req.body.title,
            description: req.body.description,
            technologies: req.body.technologies
        });

        await newProject.save();

        res.status(201).json({
            message: "Project added successfully!",
            project: newProject
        });
    } catch (error) {
        res.status(500).json({
            message: "Error adding project",
            error: error.message
        });
    }
});

// ================= CONTACT POST API =================

app.post("/api/contact", async (req, res) => {
    try {
        const newContact = new Contact({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message
        });

        await newContact.save();

        res.status(201).json({
            message: "Your message has been sent successfully!"
        });
    } catch (error) {
        res.status(500).json({
            message: "Error saving your message",
            error: error.message
        });
    }
});

// ================= CONNECT DATABASE =================

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
