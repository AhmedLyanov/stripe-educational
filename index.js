const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const router = require("./routes/index");

const app = express();
const PORT = process.env.PORT;
app.use(express.json());
app.use(cors({
  origin: '*'
}));
app.use("/auth", router);


app.get("/", (req, res) => {
  res.status(200).json({ message: "Worked!" });
});


app.listen(PORT, () => {
  mongoose.connect("mongodb://localhost:27017/")
  .then(() => console.log('DB connected'))
  .catch(() => console.error("Error connected"))
  console.log(`Server started, port:${PORT}`);
});
