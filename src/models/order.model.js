const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  order_id:    { type: String, required: true, unique: true },
  customer_id: { type: String, required: true },
  pickup_date: { type: String },
  pickup_slot: { type: String },

  pickup_location: {
    latitude:  { type: Number },
    longitude: { type: Number },
    address:   { type: String }
  },

  order_status: {
    type: String,
    enum: ["Pending", "Picked", "Processing", "Delivered", "Cancelled"],
    default: "Pending"
  },

  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
