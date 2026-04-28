const { sendMessage } = require("../services/whatsapp.service");
const { userStates, userData } = require("../state/store");
const Order = require("../models/order.model");

async function handleLocation(from, lat, lng) {
  if (userStates[from] !== "WAITING_LOCATION") {
    await sendMessage(from, "Please follow the flow.");
    return;
  }

  const orderId = "ORD_" + Date.now();

  const newOrder = new Order({
    order_id:    orderId,
    customer_id: from,
    pickup_date: userData[from].selectedDate,
    pickup_slot: userData[from].selectedSlot,
    pickup_location: {
      latitude:  lat,
      longitude: lng
    },
    order_status: "Pending"
  });

  await newOrder.save();

  await sendMessage(from,
`✅ Pickup Confirmed!

🆔 Order ID: ${orderId}
📅 ${userData[from].selectedDate}
⏰ ${userData[from].selectedSlot}
📍 Location received

Thank you for choosing LaunBreeze 🧺`);

  userStates[from] = "MAIN_MENU";
}

module.exports = { handleLocation };
