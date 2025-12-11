const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/signup", async (req, res) => {
    try {
        const { username, email, phone, city, dob, password } = req.body;

        const newUser = new User({
            username,
            email,
            phone,
            city,
            dob,
            password
        });

        await newUser.save();

        res.json({
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({
            error: "Signup failed",
            details: error.message
        });
    }
});

router.get("/all", async (req, res) => {
    try {
        const users = await User.find();   
        console.log("📌 All Users:", users);  
        res.json(users);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch users",
            details: error.message
        });
    }
});


module.exports = router;
