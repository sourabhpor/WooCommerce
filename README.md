# WooCommerce Integration API

A Node.js + Express.js + Sequelize + MySQL project that integrates with the WooCommerce REST API.

## Features

- Create WooCommerce Product
- Update WooCommerce Product
- Fetch All WooCommerce Products
- Delete WooCommerce Product
- Request Validation using Joi
- MySQL Logging
- Winston Logger
- Structured JSON Responses
- Error Handling

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize
- Axios
- Joi
- Winston

---

## Project Structure

```
project
│
├── config
├── controllers
├── helpers
├── logs
├── middlewares
├── models
├── routes
├── services
├── validators
├── .env
├── app.js
├── server.js
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Go to project directory

```bash
cd woocommerce-api
```

Install dependencies

```bash
npm install
```

Create `.env`

```env
PORT=5000

DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=root
DB_PASSWORD=

WC_STORE_URL=

WC_CONSUMER_KEY=

WC_CONSUMER_SECRET=
```

Create MySQL database

```
woocommerce_db
```

Run project

```bash
npm run dev
```

---

# API Endpoints

## Create Product

```
POST /api/woocommerce/products
```

Request

```json
{
  "name": "Chocolate Protein",
  "sku": "SKU101",
  "price": 599,
  "description": "Protein",
  "short_description": "Chocolate",
  "quantity": 20,
  "weight": "1",
  "woocommerce_category_id": [15]
}
```

Response

```json
{
  "status": "success",
  "message": "Product created successfully",
  "data": {
    "woocommerce_product_id": 7939
  }
}
```

---

## Update Product

```
PUT /api/woocommerce/products/:id
```

Request

```json
{
  "price": 699,
  "quantity": 30,
  "description": "Updated Product"
}
```

---

## Get Products

```
GET /api/woocommerce/products
```

Optional Query Parameters

```
?page=1&limit=10

?search=protein
```

---

## Delete Product

```
DELETE /api/woocommerce/products/:id
```

---

## Logging

This project maintains logs in two places:

- MySQL `logs` table
- Winston log files

```
logs/app.log

logs/error.log
```

---

## Validation

Request validation is implemented using Joi.

---

## Error Handling

All APIs return structured JSON responses.

Example

```json
{
  "status": "error",
  "message": "Failed to connect to WooCommerce"
}
```

---

## Author

Sourabh Porwal
