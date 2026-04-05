const express = require("express");
const Product = require("../modal/products");
const router = express.Router();

router.post("/addProducts", async (req, res) => {
  const { images, productTypeSize, productName, productPrice } = req.body;

  try {
    const product = new Product({
      images,
      productTypeSize,
      productName,
      productPrice,
    });
    await product.save();
    await res.status(200).json("Product added successfully", product);
  } catch (e) {
    res.status(500).json("Server Error", e);
  }
});

router.get("/products", async (req, res) => {
  try {
    const product = await Product.find();
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
});

router.delete("/deleteProduct/:id", async (req, res) => {
  try {
    const  id = req.params.id;
    console.log("Deleting ID:", id);
    const product = await Product.findByIdAndDelete(id);
    res.status(200).json(product,"Deleted Successfully");
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err });
  }
});

module.exports = router;
