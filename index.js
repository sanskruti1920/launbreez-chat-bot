require("dotenv").config();

const express    = require("express");
const connectDB  = require("./src/config/db");
const webhookRouter = require("./src/routes/webhook.route");
const seedRateCard = require("./seed");

const app = express();
app.use(express.json());

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.send("LaunBreeze Bot Running 🚀");
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/webhook", webhookRouter);

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

connectDB().then(async () => {
  await seedRateCard();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} 🚀`);
  });
});
