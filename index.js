const express = require("express");
const cors = require("cors");
const path = require('path')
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
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.get("/", (req, res) => {
  res.status(200).json({ message: "Worked!" });
});


app.listen(PORT, () => {
  mongoose.connect(process.env.MONGODB_CONNECT)
  .then(() => console.log('DB connected'))
  .catch(() => console.error("Error connected"))
  console.log(`Server started, port:${PORT}`);
});
