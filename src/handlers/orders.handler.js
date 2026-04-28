const { sendMessage } = require("../services/whatsapp.service");
const { userStates } = require("../state/store");
const { sendMainMenu } = require("./mainMenu.handler");
const Order = require("../models/order.model");

async function handlePendingOrders(from, orderId) {
  if (!orderId) {
    await sendMessage(from, "❌ Please enter a valid Order ID.");
    return;
  }

  const order = await Order.findOne({ order_id: orderId.trim() });

  if (!order) {
    await sendMessage(from, `❌ No order found with ID: *${orderId.trim()}*\n\nPlease check the Order ID and try again.`);
    await sendMainMenu(from);
    return;
  }

  if (order.order_status === "Cancelled" || order.order_status === "Delivered") {
    await sendMessage(from, `ℹ️ Order *${order.order_id}* has no pending status.\n\nCurrent Status: ${order.order_status}`);
    await sendMainMenu(from);
    return;
  }

  await sendMessage(from,
`📦 *Order Details*

🆔 Order ID: ${order.order_id}
📅 Pickup Date: ${order.pickup_date || "N/A"}
⏰ Pickup Slot: ${order.pickup_slot || "N/A"}
📌 Status: ${order.order_status}
🕒 Created: ${new Date(order.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`);

  userStates[from] = "MAIN_MENU";
  await sendMainMenu(from);
}

async function handlePendingPickups(from, orderId) {
  if (!orderId) {
    await sendMessage(from, "❌ Please enter a valid Order ID.");
    return;
  }

  const order = await Order.findOne({ order_id: orderId.trim() });

  if (!order) {
    await sendMessage(from, `❌ No order found with ID: *${orderId.trim()}*\n\nPlease check the Order ID and try again.`);
    await sendMainMenu(from);
    return;
  }

  if (order.order_status !== "Pending") {
    await sendMessage(from, `ℹ️ No pending pickup for Order *${order.order_id}*.\n\nCurrent Status: ${order.order_status}`);
    await sendMainMenu(from);
    return;
  }

  await sendMessage(from,
`🚚 *Pending Pickup Details*

🆔 Order ID: ${order.order_id}
📅 Pickup Date: ${order.pickup_date || "N/A"}
⏰ Pickup Slot: ${order.pickup_slot || "N/A"}
📌 Status: ${order.order_status}
🕒 Scheduled At: ${new Date(order.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}

Our team will arrive at your location during the selected slot. 🧺`);

  userStates[from] = "MAIN_MENU";
  await sendMainMenu(from);
}

module.exports = { handlePendingOrders, handlePendingPickups };
