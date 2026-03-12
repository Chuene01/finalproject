const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3030;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: false }));

// MongoDB connection
const mongoURL = process.env.MONGO_URL || "mongodb://mongo_db:27017/dealershipsdb";
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("MongoDB connection error:", err));

// ---- Schemas ----
const reviewSchema = new mongoose.Schema({
    id: Number,
    name: String,
    dealership: Number,
    review: String,
    purchase: Boolean,
    purchase_date: String,
    car_make: String,
    car_model: String,
    car_year: Number,
    another_great_service: Boolean,
});

const dealerSchema = new mongoose.Schema({
    id: Number,
    city: String,
    state: String,
    st: String,
    address: String,
    zip: String,
    lat: Number,
    long: Number,
    short_name: String,
    full_name: String,
    phone: String,
    website: String,
});

const Review = mongoose.model("Review", reviewSchema);
const Dealer = mongoose.model("Dealer", dealerSchema);

// ---- Seed Data ----
async function seedData() {
    const count = await Dealer.countDocuments();
    if (count > 0) return;

    const dealers = [
        { id: 1, city: "Chicago", state: "Illinois", st: "IL", address: "123 Auto Blvd", zip: "60601", lat: 41.878, long: -87.629, short_name: "chi_cars", full_name: "Chicago Cars", phone: "312-555-0001", website: "https://chicagocars.com" },
        { id: 2, city: "New York", state: "New York", st: "NY", address: "456 Fifth Ave", zip: "10018", lat: 40.748, long: -73.985, short_name: "ny_cars", full_name: "New York Cars", phone: "212-555-0002", website: "https://nycars.com" },
        { id: 3, city: "Los Angeles", state: "California", st: "CA", address: "789 Sunset Blvd", zip: "90028", lat: 34.098, long: -118.329, short_name: "la_cars", full_name: "LA Cars", phone: "310-555-0003", website: "https://lacars.com" },
        { id: 4, city: "Houston", state: "Texas", st: "TX", address: "321 Motor Dr", zip: "77001", lat: 29.760, long: -95.369, short_name: "hou_cars", full_name: "Houston Cars", phone: "713-555-0004", website: "https://houstoncars.com" },
        { id: 5, city: "Wichita", state: "Kansas", st: "KS", address: "500 Prairie Rd", zip: "67201", lat: 37.688, long: -97.336, short_name: "wich_cars", full_name: "Wichita Cars", phone: "316-555-0005", website: "https://wichitacars.com" },
        { id: 6, city: "Topeka", state: "Kansas", st: "KS", address: "800 Capitol Ave", zip: "66601", lat: 39.048, long: -95.677, short_name: "top_cars", full_name: "Topeka Cars", phone: "785-555-0006", website: "https://topekacars.com" },
        { id: 7, city: "Miami", state: "Florida", st: "FL", address: "555 Biscayne Blvd", zip: "33132", lat: 25.775, long: -80.192, short_name: "mia_cars", full_name: "Miami Cars", phone: "305-555-0007", website: "https://miamicars.com" },
        { id: 8, city: "Phoenix", state: "Arizona", st: "AZ", address: "200 Desert Rd", zip: "85001", lat: 33.448, long: -112.074, short_name: "phx_cars", full_name: "Phoenix Cars", phone: "602-555-0008", website: "https://phoenixcars.com" },
        { id: 9, city: "Seattle", state: "Washington", st: "WA", address: "1000 Pike St", zip: "98101", lat: 47.609, long: -122.337, short_name: "sea_cars", full_name: "Seattle Cars", phone: "206-555-0009", website: "https://seattlecars.com" },
        { id: 10, city: "Denver", state: "Colorado", st: "CO", address: "750 Mile High Dr", zip: "80201", lat: 39.739, long: -104.984, short_name: "den_cars", full_name: "Denver Cars", phone: "303-555-0010", website: "https://denvercars.com" },
    ];

    const reviews = [
        { id: 1, name: "John Smith", dealership: 1, review: "Excellent service and friendly staff. Highly recommend!", purchase: true, purchase_date: "2023-11-15", car_make: "Toyota", car_model: "Camry", car_year: 2023 },
        { id: 2, name: "Sarah Johnson", dealership: 1, review: "Great experience buying my new SUV. The team was very helpful.", purchase: true, purchase_date: "2023-10-20", car_make: "Ford", car_model: "Explorer", car_year: 2022 },
        { id: 3, name: "Mike Davis", dealership: 2, review: "Very professional dealership. Got a great deal on my new car.", purchase: true, purchase_date: "2023-12-01", car_make: "Honda", car_model: "CR-V", car_year: 2023 },
        { id: 4, name: "Emily Chen", dealership: 3, review: "Fantastic experience from start to finish. Will definitely return.", purchase: true, purchase_date: "2023-09-10", car_make: "BMW", car_model: "3 Series", car_year: 2023 },
        { id: 5, name: "Robert Wilson", dealership: 5, review: "Good selection of vehicles. The staff was knowledgeable and helpful.", purchase: false, purchase_date: "2023-11-05", car_make: "Chevrolet", car_model: "Equinox", car_year: 2022 },
    ];

    await Dealer.insertMany(dealers);
    await Review.insertMany(reviews);
    console.log("✅ Seed data inserted");
}

seedData();

// ---- Routes ----

// Fetch all dealers
app.get("/fetchDealers", async (req, res) => {
    try {
        const dealers = await Dealer.find({});
        res.json(dealers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Fetch dealers by state
app.get("/fetchDealers/:state", async (req, res) => {
    try {
        const dealers = await Dealer.find({ state: req.params.state });
        res.json(dealers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Fetch single dealer by ID
app.get("/fetchDealer/:id", async (req, res) => {
    try {
        const dealer = await Dealer.findOne({ id: parseInt(req.params.id) });
        if (!dealer) return res.status(404).json({ error: "Dealer not found" });
        res.json(dealer);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Fetch all reviews
app.get("/fetchReviews", async (req, res) => {
    try {
        const reviews = await Review.find({});
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Fetch reviews by dealer ID
app.get("/fetchReviews/dealer/:id", async (req, res) => {
    try {
        const reviews = await Review.find({ dealership: parseInt(req.params.id) });
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Insert a review
app.post("/insertReview", async (req, res) => {
    const data = req.body;
    try {
        const maxReview = await Review.findOne({}).sort({ id: -1 });
        const newId = maxReview ? maxReview.id + 1 : 1;
        const review = new Review({ ...data, id: newId });
        await review.save();
        res.json({ status: 200, message: "Review inserted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/", (req, res) => {
    res.json({ message: "Cars Dealership Node.js Backend is running!" });
});

app.listen(port, () => {
    console.log(`🚀 Backend server running on port ${port}`);
});
