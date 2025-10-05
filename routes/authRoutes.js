const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { MongoClient } = require("mongodb");

require("dotenv").config();

const uri = process.env.MONGODB_URI; // Store in environment variables
const client = new MongoClient(uri);
const JWT_SECRET = process.env.JWT_SECRET; // Store in environment variables
const SALT_WORK_FACTOR = 10;

router.post("/", async (req, res) => {
  try {
    const { email, password } = req.body;

    await client.connect();
    const db = client.db("schoolSystem");
    const users = db.collection("users");

    //// In case there's a need to work out the encrypted password, uncomment this part and comment the rest
    // const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
    // bcrypt.hash("daniel123", salt, (err, hash) => { // replace with actual password
    //   if (err) {
    //     // Handle error
    //     console.error("Error hashing password:", err);
    //     return;
    //   }
    //   // Store the 'hash' in your database
    //   console.log("Hashed password:", hash);
    // });

    // Find user by email
    const user = await users.findOne({ email: email });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ success: true, token, userName: user.name, userID: user._id });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  } finally {
    await client.close();
  }
});

module.exports = router;
