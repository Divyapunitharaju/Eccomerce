const express = require("express");
const router = express.Router();
const Category = require("../modal/category") 
const categories = require("../router/SampleData");

router.post("/categoryAdd", async (req, res) => {
  try {
    const { title, subtitle, discount, images, itemCount } = req.body;

    const category = new Category({
      title,
      subtitle,
      discount,
      itemCount,
      images,
    });

    await category.save();
    res.status(200).json("Category created", category);
  } catch (err) {
    res.status(500).json("Server error", err);
  }
});

router.get("/category", async (req, res) => {
  try {
    const category = await Category.find();

    res.status(200).json(category);
  } catch (err) {
    res.status(500).json("Server error", err);
  }
});

module.exports = router;
