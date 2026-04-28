const mongoose = require("mongoose");

const packageSchema = new mongoose.Schema({
  package_id:        { type: String, required: true, unique: true },
  customer_id:       { type: String, required: true },
  package_name:      { type: String, required: true },
  services_included: [{ type: String }],
  total_price:       { type: Number },
  offer_id:          { type: String },
  status:            { type: String, enum: ["Active", "Expired", "Cancelled"], default: "Active" },
  created_at:        { type: Date, default: Date.now }
});

module.exports = mongoose.model("Package", packageSchema);
