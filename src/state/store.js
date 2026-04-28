// In-memory session storage (per user phone number)
// Replace with Redis or DB for production

const userStates = {};  // tracks conversation state per user
const userData   = {};  // tracks temp data (date, slot, etc.) per user

module.exports = { userStates, userData };
