import express from "express";
import urlRoutes from "./routes/urlRoutes";
const cors = require("cors");

const app = express();

// ✅ Body parsing middleware
app.use(express.json()); // for JSON bodies
app.use(express.urlencoded({ extended: true })); // for form submissions
app.use(cors()); // Enable CORS
app.use("/", urlRoutes);

export default app;
