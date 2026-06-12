const woocommerceService = require("../services/woocommerce.service");
const Log = require("../models/log.model");
const { successResponse, errorResponse } = require("../helpers/response");
const logger = require("../helpers/logger");

const createProduct = async (req, res) => {
  try {
    const product = await woocommerceService.createProduct(req.body);

    await Log.create({
      action: "CREATE_PRODUCT",
      request: req.body,
      response: product,
      status: "SUCCESS",
    });

    logger.info(`CREATE_PRODUCT Success | Product ID: ${product.id}`);

    return successResponse(
      res,
      "Product created successfully",
      {
        woocommerce_product_id: product.id,
      },
      201,
    );
  } catch (error) {
    await Log.create({
      action: "CREATE_PRODUCT",
      request: req.body,
      response: { error: error.message },
      status: "FAILED",
    });
    logger.error(`CREATE_PRODUCT Failed | ${error.message}`);
    return errorResponse(res, error.message);
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await woocommerceService.updateProduct(
      req.params.id,
      req.body,
    );

    await Log.create({
      action: "UPDATE_PRODUCT",
      request: req.body,
      response: product,
      status: "SUCCESS",
    });
    logger.info(`UPDATE_PRODUCT Success | Product ID: ${product.id}`);

    return successResponse(res, "Product updated successfully", product);
  } catch (error) {
    await Log.create({
      action: "UPDATE_PRODUCT",
      request: req.body,
      response: error.response?.data || error.message,
      status: "FAILED",
    });
    logger.error(`UPDATE_PRODUCT Failed | ${error.message}`);

    return errorResponse(res, error.response?.data?.message || error.message);
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await woocommerceService.getProducts(req.query);

    await Log.create({
      action: "GET_PRODUCTS",
      request: req.query,
      response: {
        count: products.length,
      },
      status: "SUCCESS",
    });

    logger.info(`GET_PRODUCTS Success | Count: ${products.length}`);

    return successResponse(res, "Products fetched successfully", {
      fetched: products.length,
      products,
    });
  } catch (error) {
    await Log.create({
      action: "GET_PRODUCTS",
      request: req.query,
      response: error.response?.data || error.message,
      status: "FAILED",
    });
    logger.error(`GET_PRODUCTS Failed | ${error.message}`);
    return errorResponse(res, error.response?.data?.message || error.message);
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await woocommerceService.deleteProduct(req.params.id);

    await Log.create({
      action: "DELETE_PRODUCT",
      request: {
        id: req.params.id,
      },
      response: product,
      status: "SUCCESS",
    });
    logger.info(`DELETE_PRODUCT Success | Product ID: ${req.params.id}`);
    return successResponse(
      res,
      "Product permanently deleted from WooCommerce",
      {},
    );
  } catch (error) {
    await Log.create({
      action: "DELETE_PRODUCT",
      request: {
        id: req.params.id,
      },
      response: error.response?.data || error.message,
      status: "FAILED",
    });
    logger.error(`DELETE_PRODUCT Failed | ${error.message}`);
    return errorResponse(res, error.response?.data?.message || error.message);
  }
};

module.exports = {
  createProduct,
  updateProduct,
  getProducts,
  deleteProduct,
};
