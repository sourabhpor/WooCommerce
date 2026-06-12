const express = require("express");
const app = express();
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());

const woocommerceRoutes = require("./routes/woocommerce.routes");

app.use("/api/woocommerce", woocommerceRoutes);

app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "WooCommerce API Running",
  });
});

app.use(errorHandler);

module.exports = app;
