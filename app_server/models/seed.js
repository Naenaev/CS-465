const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../data/trips.json');

const dbURI = 'mongodb://127.0.0.1:27017/travlr';

mongoose.connect(dbURI);

mongoose.connection.on('connected', () => {
    console.log(`Seed script connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
    console.log(`Seed connection error: ${err}`);
});

const seedDB = async () => {
    try {
        await Trip.deleteMany({});
        await Trip.insertMany(trips);
        console.log(`Trips seeded successfully. Inserted: ${trips.length}`);
    } catch (err) {
        console.log(`Seeding error: ${err}`);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();
