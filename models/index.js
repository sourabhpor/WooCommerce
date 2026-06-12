const sequelize = require("../config/database");

const db = {};

db.sequelize = sequelize;

db.Log = require("./log.model");

module.exports = db;
