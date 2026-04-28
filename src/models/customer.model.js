const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  customer_id:   { type: String, required: true, unique: true },
  user_id:       { type: String },
  name:          { type: String, required: true },
  phone_number:  { type: String, required: true },
  address:       { type: String },
  customer_type: { type: String, enum: ["Retail", "Hotel", "Hostel"], default: "Retail" }
});

module.exports = mongoose.model("Customer", customerSchema);
