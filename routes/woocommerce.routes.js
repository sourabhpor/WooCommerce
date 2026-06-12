const express = require("express");

const router = express.Router();

const validate = require("../middlewares/validate");

const {
  createProductSchema,
  updateProductSchema,
} = require("../validators/product.validator");

const controller = require("../controllers/woocommerce.controller");

router.post(
  "/products",
  validate(createProductSchema),
  controller.createProduct,
);

router.put(
  "/products/:id",
  validate(updateProductSchema),
  controller.updateProduct,
);

router.get("/products", controller.getProducts);

router.delete("/products/:id", controller.deleteProduct);

module.exports = router;
