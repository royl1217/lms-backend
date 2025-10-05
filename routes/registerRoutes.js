const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { MongoClient } = require("mongodb");
const User = require("../models/userModel");

require("dotenv").config();

const uri = process.env.MONGODB_URI; // Store in environment variables
const client = new MongoClient(uri);
const JWT_SECRET = process.env.JWT_SECRET; // Store in environment variables
const SALT_WORK_FACTOR = 10;

router.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    await client.connect();
    const db = client.db("schoolSystem");
    const users = db.collection("users");

    // Work out the encrypted password
    const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
    bcrypt.hash(password, salt, async (err, hash) => {
      if (err) {
        // Handle error
        console.error("Error hashing password:", err);
        return;
      }

      // Store the 'hash' in your database
      const newUser = new User({
        name: name,
        email: email,
        password: hash,
      });
      await newUser.save();
      res.json({ success: true });
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  } finally {
    await client.close();
  }
});

module.exports = router;
