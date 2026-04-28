const { sendMessage, sendInteractiveMessage } = require("../services/whatsapp.service");
const { userStates } = require("../state/store");
const { getRateCard } = require("../services/rateCard.service");

async function sendCategoryMenu(to) {
  userStates[to] = "VIEW_RATE_CARD_CATEGORY";

  const rateCard = await getRateCard();
  const categories = rateCard.categories || [];

  const rows = categories.map((cat, index) => ({
    id: `cat_${index}`,
    title: cat.categoryName.substring(0, 24)
  }));

  await sendInteractiveMessage(to, {
    type: "list",
    body: { text: "🧺 *LaunBreeze Rate Card*\nSelect a category to view prices:" },
    action: {
      button: "View Categories",
      sections: [{ title: "Categories", rows }]
    }
  });
}

async function handleCategorySelection(from, option) {
  const rateCard = await getRateCard();
  const categories = rateCard.categories || [];

  const index = parseInt(option.replace("cat_", ""), 10);
  const category = categories[index];

  if (!category) {
    await sendMessage(from, "Invalid selection. Please try again.");
    await sendCategoryMenu(from);
    return;
  }

  const lines = [`*${category.categoryName}*\n`];
  for (const item of category.items) {
    lines.push(`• ${item.itemName}`);
  }

  await sendMessage(from, lines.join("\n"));

  // Let user pick another category or go back
  await sendInteractiveMessage(from, {
    type: "button",
    body: { text: "What would you like to do next?" },
    action: {
      buttons: [
        { type: "reply", reply: { id: "view_more_categories", title: "View More" } },
        { type: "reply", reply: { id: "main_menu",            title: "Main Menu" } }
      ]
    }
  });

  userStates[from] = "RATE_CARD_NEXT_ACTION";
}

async function handleRateCardNextAction(from, option) {
  const { sendMainMenu } = require("./mainMenu.handler");

  if (option === "view_more_categories") {
    await sendCategoryMenu(from);
  } else {
    userStates[from] = "MAIN_MENU";
    await sendMainMenu(from);
  }
}

module.exports = { sendCategoryMenu, handleCategorySelection, handleRateCardNextAction };
