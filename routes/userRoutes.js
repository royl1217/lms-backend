const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

router.post("/", async (req, res) => {
  const user = await User.create(req.body);
  res.send(user);
});

router.get("/", async (req, res) => {
  const users = await User.find().select("-password");
  res.send(users);
});

module.exports = router;
