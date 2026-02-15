/**
 * app_server/controllers/travlr.js
 * Controller functions for Travlr Getaways pages.
 */

const fs = require("fs");
const path = require("path");

/**
 * Helper: returns "selected" for the active nav item
 */
function navState(activeKey) {
    return {
        homeActive: activeKey === "home" ? "selected" : "",
        travelActive: activeKey === "travel" ? "selected" : "",
        roomsActive: activeKey === "rooms" ? "selected" : "",
        mealsActive: activeKey === "meals" ? "selected" : "",
        newsActive: activeKey === "news" ? "selected" : "",
        aboutActive: activeKey === "about" ? "selected" : "",
        contactActive: activeKey === "contact" ? "selected" : ""
    };
}

/**
 * Helper: read trips.json from /data/trips.json (project root)
 * Controller lives in /app_server/controllers, so we go up two levels.
 */
function loadTrips() {
    try {
        const tripsPath = path.join(__dirname, "..", "..", "data", "trips.json");
        const raw = fs.readFileSync(tripsPath, "utf8");
        const parsed = JSON.parse(raw);

        // Ensure it's always an array
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        console.error("Could not load trips.json:", err.message);
        return [];
    }
}

const index = (req, res) => {
    res.render("index", {
        title: "Travlr Getaways",
        ...navState("home")
    });
};

const travel = (req, res) => {
    const trips = loadTrips();

    res.render("travel", {
        title: "Travel",
        trips: trips,
        ...navState("travel")
    });
};

const rooms = (req, res) => {
    res.render("rooms", {
        title: "Rooms",
        ...navState("rooms")
    });
};

const meals = (req, res) => {
    res.render("meals", {
        title: "Meals",
        ...navState("meals")
    });
};

const news = (req, res) => {
    res.render("news", {
        title: "News",
        ...navState("news")
    });
};

const about = (req, res) => {
    res.render("about", {
        title: "About",
        ...navState("about")
    });
};

const contact = (req, res) => {
    res.render("contact", {
        title: "Contact",
        ...navState("contact")
    });
};

module.exports = {
    index,
    travel,
    rooms,
    meals,
    news,
    about,
    contact
};
