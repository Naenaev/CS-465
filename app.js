const express = require("express");
const path = require("path");

// Database connection (API owns the data layer)
require("./app_api/models/db");

// Routes
const indexRouter = require("./app_server/routes/index");
const apiRouter = require("./app_api/routes/index");

const app = express();

// Views + view engine
app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static files
app.use("/css", express.static(path.join(__dirname, "css")));
app.use("/images", express.static(path.join(__dirname, "images")));

// Routes
app.use("/", indexRouter);
app.use("/api", apiRouter);

// Start server
const port = 3000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});