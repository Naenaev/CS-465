const mongoose = require("mongoose");
const Trip = mongoose.model("Trip");

const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        res.status(200).json(trips);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const tripsFindByCode = async (req, res) => {
    const tripCode = req.params.tripCode;

    try {
        const trip = await Trip.find({ code: tripCode });

        if (!trip || trip.length === 0) {
            return res.status(404).json({ message: "Trip not found" });
        }

        res.status(200).json(trip);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};