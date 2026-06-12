const axios = require("axios");
require("dotenv").config();

const wooCommerce = axios.create({
  baseURL: `${process.env.WC_STORE_URL}/wp-json/wc/v3`,
  headers: {
    "Content-Type": "application/json",
  },
});

module.exports = wooCommerce;
