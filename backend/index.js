const express = require("express");
const { default: mongoose } = require("mongoose");
require("dotenv").config();
const userRouter = require("./router/LoginRegister");
const categroyRouter = require("./router/Category");
const productRouter = require("./router/Product");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.use(express.static("public"));

const PORT = process.env.PORT;
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("mongodb connected");
  })
  .catch(() => {
    console.log("Error while connecting mongodb");
  });

app.get("/", (req, res) => {
  console.log("Server started");
  res.send("response sended");
});

app.use("/", userRouter);

app.use("/", categroyRouter);

app.use("/", productRouter);

app.listen(PORT, () => {
  console.log("Server is running", PORT);
});
