const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
  offer_id:            { type: String, required: true, unique: true },
  title:               { type: String, required: true },
  description:         { type: String },
  discount_percentage: { type: Number },
  valid_till:          { type: Date },
  is_active:           { type: Boolean, default: true }
});

module.exports = mongoose.model("Offer", offerSchema);
