const RateCard = require("../models/rateCard.model");
const fallback = require("../data/rateCard.json");

async function getRateCard() {
  const doc = await RateCard.findOne();
  if (doc) return doc;

  console.warn("Rate card not found in DB, using local rateCard.json as fallback.");
  return fallback;
}

module.exports = { getRateCard };
