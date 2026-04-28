const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true },
    price: { type: Number, default: null },
  },
  { _id: false }
);

const categorySchema = new mongoose.Schema(
  {
    categoryName: { type: String, required: true },
    items: [itemSchema],
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    serviceType: {
      type: String,
      required: true,
      enum: ["Wash + Iron", "Iron"],
    },
    categories: [categorySchema],
  },
  { _id: false }
);

const rateCardSchema = new mongoose.Schema(
  {
    services: [serviceSchema],
    categories: [categorySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("RateCard", rateCardSchema);
