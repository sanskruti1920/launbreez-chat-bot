const rateCardData = require("./src/data/rateCard.json");
const RateCard = require("./src/models/rateCard.model");

async function seedRateCard() {
  const existing = await RateCard.countDocuments();
  if (existing > 0) {
    console.log("Rate card already exists in DB, skipping seed.");
    return;
  }
  const doc = await RateCard.create(rateCardData);
  console.log("Rate card seeded successfully. ID:", doc._id);
}

module.exports = seedRateCard;

// Allow running directly: node seed.js
if (require.main === module) {
  require("dotenv").config();
  const mongoose = require("mongoose");
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => seedRateCard())
    .then(() => mongoose.disconnect())
    .catch((err) => {
      console.error("Seed failed:", err.message);
      process.exit(1);
    });
}
