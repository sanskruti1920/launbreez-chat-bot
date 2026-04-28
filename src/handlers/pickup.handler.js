const { sendMessage, sendInteractiveMessage } = require("../services/whatsapp.service");
const { userStates, userData } = require("../state/store");
const { sendMainMenu } = require("./mainMenu.handler");

async function handleSelectDate(from, option) {
  if (option === "today" || option === "tomorrow") {
    userData[from].selectedDate = option === "today" ? "Today" : "Tomorrow";
    userStates[from] = "SCHEDULE_PICKUP";

    await sendInteractiveMessage(from, {
      type: "button",
      body: { text: "Select Time Slot:" },
      action: {
        buttons: [
          { type: "reply", reply: { id: "slot_1", title: "10AM - 12PM" } },
          { type: "reply", reply: { id: "slot_2", title: "12PM - 3PM"  } },
          { type: "reply", reply: { id: "slot_3", title: "3PM - 6PM"   } }
        ]
      }
    });

  } else {
    await sendMessage(from, "Please choose Today or Tomorrow.");
  }
}

async function handleSchedulePickup(from, option) {
  const slots = {
    slot_1: "10AM - 12PM",
    slot_2: "12PM - 3PM",
    slot_3: "3PM - 6PM"
  };

  if (slots[option]) {
    userData[from].selectedSlot = slots[option];
    userStates[from] = "CONFIRM_PICKUP";

    await sendInteractiveMessage(from, {
      type: "button",
      body: {
        text: `📅 ${userData[from].selectedDate}\n⏰ ${userData[from].selectedSlot}\n\nConfirm Pickup?`
      },
      action: {
        buttons: [
          { type: "reply", reply: { id: "confirm_pickup", title: "Confirm" } },
          { type: "reply", reply: { id: "cancel_pickup",  title: "Cancel"  } }
        ]
      }
    });

  } else {
    await sendMessage(from, "Please select a valid time slot.");
  }
}

async function handleConfirmPickup(from, option) {
  if (option === "confirm_pickup") {
    userStates[from] = "WAITING_LOCATION";

    await sendMessage(from,
`📍 Please send your location.

👉 Tap 📎 (attachment icon)
👉 Select "Location"
👉 Send your current location`);

  } else if (option === "cancel_pickup") {
    await sendMessage(from, "❌ Pickup Cancelled.");
    userStates[from] = "MAIN_MENU";
    await sendMainMenu(from);

  } else {
    await sendMessage(from, "Please confirm or cancel.");
  }
}

module.exports = { handleSelectDate, handleSchedulePickup, handleConfirmPickup };
