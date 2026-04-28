const express = require("express");
const router = express.Router();

const { userStates, userData } = require("../state/store");
const { sendMainMenu, handleMainMenu } = require("../handlers/mainMenu.handler");
const { handleSelectDate, handleSchedulePickup, handleConfirmPickup } = require("../handlers/pickup.handler");
const { handlePendingOrders, handlePendingPickups } = require("../handlers/orders.handler");
const { handleLocation } = require("../handlers/location.handler");
const { handleCategorySelection, handleRateCardNextAction } = require("../handlers/rateCard.handler");
const { sendMessage } = require("../services/whatsapp.service");
const Customer = require("../models/customer.model");

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "launbreeze123";

// ── Webhook Verification ──────────────────────────────────────────────────────
router.get("/", (req, res) => {
  const mode      = req.query["hub.mode"];
  const token     = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// ── Webhook Receiver ──────────────────────────────────────────────────────────
router.post("/", async (req, res) => {
  try {
    const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

    if (!message) return res.sendStatus(200);

    const from = message.from;

    // Init session
    if (!userStates[from]) userStates[from] = "MAIN_MENU";
    if (!userData[from])   userData[from]   = {};

    // Handle location message
    if (message.type === "location") {
      console.log("📍 Location received:", message.location.latitude, message.location.longitude);
      await handleLocation(from, message.location.latitude, message.location.longitude);
      return res.sendStatus(200);
    }

    // Parse selected option
    let selectedOption = null;
    if (message.type === "interactive") {
      if (message.interactive.type === "list_reply")   selectedOption = message.interactive.list_reply.id;
      if (message.interactive.type === "button_reply") selectedOption = message.interactive.button_reply.id;
    } else if (message.type === "text") {
      selectedOption = message.text?.body?.trim();
    }

    console.log(`User (${from}) state: ${userStates[from]} | option: ${selectedOption}`);

    // Auto-register customer if not exists
    let customer = await Customer.findOne({ phone_number: from });
    if (!customer) {
      customer = new Customer({
        customer_id:   "CUST_" + Date.now(),
        name:          "New User",
        phone_number:  from,
        address:       "To be updated",
        customer_type: "Retail"
      });
      await customer.save();
    }

    // Route by state
    switch (userStates[from]) {
      case "MAIN_MENU":
        await handleMainMenu(from, selectedOption);
        break;

      case "SELECT_DATE":
        await handleSelectDate(from, selectedOption);
        break;

      case "SCHEDULE_PICKUP":
        await handleSchedulePickup(from, selectedOption);
        break;

      case "CONFIRM_PICKUP":
        await handleConfirmPickup(from, selectedOption);
        break;

      case "WAITING_ORDER_ID_ORDERS":
        await handlePendingOrders(from, selectedOption);
        break;

      case "WAITING_ORDER_ID_PICKUPS":
        await handlePendingPickups(from, selectedOption);
        break;

      case "VIEW_RATE_CARD_CATEGORY":
        await handleCategorySelection(from, selectedOption);
        break;

      case "RATE_CARD_NEXT_ACTION":
        await handleRateCardNextAction(from, selectedOption);
        break;

      case "WAITING_LOCATION":
        await sendMessage(from, "📍 Please send your location to proceed.");
        break;

      default:
        userStates[from] = "MAIN_MENU";
        await sendMainMenu(from);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("Webhook Error:", err);
    res.sendStatus(500);
  }
});

module.exports = router;
