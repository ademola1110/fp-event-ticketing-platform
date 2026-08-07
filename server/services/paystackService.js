const axios = require("axios");

// Initialize Payment
const initializeTransaction = async ({
  email,
  amount,
  reference,
  callback_url,
  metadata,
}) => {
  const response = await axios.post(
    "https://api.paystack.co/transaction/initialize",
    {
      email,
      amount,
      reference,
      callback_url,
      metadata,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
    },
  );

  return response.data;
};

// Verify Payment
const verifyTransaction = async (reference) => {
  const response = await axios.get(
    `https://api.paystack.co/transaction/verify/${reference}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      },
    },
  );

  return response.data;
};

module.exports = {
  initializeTransaction,
  verifyTransaction,
};
