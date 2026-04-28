const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  user_id:       { type: String, required: true, unique: true },
  name:          { type: String, required: true },
  phone_number:  { type: String, required: true, unique: true },
  email:         { type: String },
  address:       { type: String },
  customer_type: { type: String, enum: ["Retail", "Hotel", "Hostel"], default: "Retail" }
});

module.exports = mongoose.model("User", userSchema);
