const { sendMessage, sendInteractiveMessage } = require("../services/whatsapp.service");
const { userStates } = require("../state/store");
const { sendCategoryMenu } = require("./rateCard.handler");

async function sendMainMenu(to) {
  userStates[to] = "MAIN_MENU";

  await sendInteractiveMessage(to, {
    type: "list",
    body: { text: "Welcome to LaunBreeze 🧺\nPlease choose an option:" },
    action: {
      button: "View Options",
      sections: [
        {
          title: "Main Menu",
          rows: [
            { id: "1", title: "Schedule Pickup" },
            { id: "2", title: "Pending Orders" },
            { id: "3", title: "Pending Pickups" },
            { id: "4", title: "View Our Services" },
            { id: "5", title: "Contact Us" }
          ]
        }
      ]
    }
  });
}

async function handleMainMenu(from, option) {
  if (option === "1") {
    userStates[from] = "SELECT_DATE";

    await sendInteractiveMessage(from, {
      type: "button",
      body: { text: "Schedule Pickup for:" },
      action: {
        buttons: [
          { type: "reply", reply: { id: "today",    title: "Today" } },
          { type: "reply", reply: { id: "tomorrow", title: "Tomorrow" } }
        ]
      }
    });

  } else if (option === "2") {
    userStates[from] = "WAITING_ORDER_ID_ORDERS";
    await sendMessage(from, "🔍 Please enter your *Order ID* to check your pending orders:");

  } else if (option === "3") {
    userStates[from] = "WAITING_ORDER_ID_PICKUPS";
    await sendMessage(from, "🔍 Please enter your *Order ID* to check your pending pickups:");

  } else if (option === "4") {
    await sendCategoryMenu(from);

  } else if (option === "5") {
    await sendMessage(from,
`📞 Contact us:
info@launbreeze.com
or at
+91 90095 00980

🌐 www.launbreeze.com`);
    await sendMainMenu(from);

  } else {
    await sendMainMenu(from);
  }
}

module.exports = { sendMainMenu, handleMainMenu };
