const axios = require("axios");

const BASE_URL = `https://graph.facebook.com/v18.0`;

const getHeaders = () => ({
  Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
  "Content-Type": "application/json"
});

async function sendMessage(to, message) {
  await axios.post(
    `${BASE_URL}/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      text: { body: message }
    },
    { headers: getHeaders() }
  );
}

async function sendInteractiveMessage(to, interactive) {
  await axios.post(
    `${BASE_URL}/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      type: "interactive",
      interactive
    },
    { headers: getHeaders() }
  );
}

module.exports = { sendMessage, sendInteractiveMessage };
