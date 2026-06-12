const Joi = require("joi");

const createProductSchema = Joi.object({
  name: Joi.string().required(),
  sku: Joi.string().required(),
  price: Joi.number().required(),
  description: Joi.string().allow("").optional(),
  short_description: Joi.string().allow("").optional(),
  quantity: Joi.number().integer().min(0).required(),
  weight: Joi.string().optional(),
  woocommerce_category_id: Joi.array().items(Joi.number()).required(),
});

const updateProductSchema = Joi.object({
  price: Joi.number().optional(),
  description: Joi.string().allow("").optional(),
  short_description: Joi.string().allow("").optional(),
  quantity: Joi.number().integer().min(0).optional(),
  weight: Joi.string().optional(),
});

module.exports = {
  createProductSchema,
  updateProductSchema,
};
