const wooCommerce = require("../config/wooCommerce");

const createProduct = async (productData) => {
  const payload = {
    name: productData.name,
    sku: productData.sku,
    regular_price: productData.price.toString(),
    description: productData.description,
    short_description: productData.short_description,
    weight: productData.weight,
    stock_quantity: productData.quantity,
    manage_stock: true,
    categories: productData.woocommerce_category_id.map((id) => ({
      id,
    })),
  };

  const response = await wooCommerce.post("/products", payload, {
    params: {
      consumer_key: process.env.WC_CONSUMER_KEY,
      consumer_secret: process.env.WC_CONSUMER_SECRET,
    },
  });

  return response.data;
};

const updateProduct = async (id, productData) => {
  const payload = {};

  if (productData.price) {
    payload.regular_price = productData.price.toString();
  }

  if (productData.description) {
    payload.description = productData.description;
  }

  if (productData.short_description) {
    payload.short_description = productData.short_description;
  }

  if (productData.quantity !== undefined) {
    payload.stock_quantity = productData.quantity;
    payload.manage_stock = true;
  }

  if (productData.weight) {
    payload.weight = productData.weight;
  }

  const response = await wooCommerce.put(`/products/${id}`, payload, {
    params: {
      consumer_key: process.env.WC_CONSUMER_KEY,
      consumer_secret: process.env.WC_CONSUMER_SECRET,
    },
  });

  return response.data;
};

const getProducts = async (query) => {
  const params = {
    consumer_key: process.env.WC_CONSUMER_KEY,
    consumer_secret: process.env.WC_CONSUMER_SECRET,
    page: query.page || 1,
    per_page: query.limit || 10,
  };

  // Search by product name
  if (query.search) {
    params.search = query.search;
  }

  const response = await wooCommerce.get("/products", {
    params,
  });

  return response.data;
};

const deleteProduct = async (id) => {
  const response = await wooCommerce.delete(`/products/${id}`, {
    params: {
      consumer_key: process.env.WC_CONSUMER_KEY,
      consumer_secret: process.env.WC_CONSUMER_SECRET,
      force: true,
    },
  });

  return response.data;
};

module.exports = {
  createProduct,
  updateProduct,
  getProducts,
  deleteProduct,
};
