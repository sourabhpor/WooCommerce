const app = require("./app");
require("dotenv").config();

const db = require("./models");

const PORT = process.env.PORT || 5000;

db.sequelize
  .authenticate()
  .then(async () => {
    console.log("✅ Database Connected");

    await db.sequelize.sync();

    console.log("✅ Database Synced");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
