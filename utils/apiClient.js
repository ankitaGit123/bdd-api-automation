const axios = require("axios");

const BASE_URL = "https://httpbin.org";

async function login(payload) {
  // httpbin returns 200 and echoes the request data.
  const response = await axios.post(`${BASE_URL}/post`, payload, {
    headers: { "Content-Type": "application/json" },
    validateStatus: () => true
  });

  return response;
}

module.exports = { login };
