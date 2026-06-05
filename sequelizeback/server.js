const express = require("express");
require("dotenv").config();
const cors = require("cors");
const route = require("./routes/users.js");
const app = express();

app.use(cors());
app.use(express.json());
const sequelize = require("./Config/database");
require("./models/user");

sequelize
  .sync()
  .then(() => {
    console.log("Database synced");
  })
  .catch((err) => console.error(err));

app.get("/", (req, res) => {
  res.send("API running");
});

app.use("/users", route);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
