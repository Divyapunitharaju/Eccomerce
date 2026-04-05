const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../modal/register");
const UserLogin = require("../modal/login");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const hasedPasword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hasedPasword,
    });

    await user.save();

    res.status(200).json("User registered");
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserLogin.findOne({ email });

    if (!user) {
      return res.status(404).json("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json("Invalid password");
    }

    const token = await jwt.sign({id:user.id},process.env.JWT_TOKEN,{expiresIn:"1h"})
   
    res.status(200).json({message:"User Logged in successfully",token});
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
