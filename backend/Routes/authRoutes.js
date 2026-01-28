import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";


mongoose.connect('mongodb+srv://earljoe23_db_user:animehubpassword@cluster0.lsxz5ob.mongodb.net/').then(() => console.log("Database connected successfully")).catch(err => console.log("MongoDB connection error: ", err));

const router = express.Router();



router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" }) || res.json({ message: "Invalid email or password" });
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) return res.status(401).json({ message: "Invalid password" }) ||  res.json({ message: "Invalid email or password" });

        const token = jwt.sign({ id: user._id }, "SECRET123", {
             expiresIn: '1h' 
        });
  
    
   res.json({ message: "login successful", token, username: user.username });
    } catch (error) {
        console.error("Login error:", error);
        res.json({ message: error.message });
    }

})

router.post('/signup', async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10); 
        const user = await User.create({ username, email, password: hashedPassword });
        res.json({ message: "User created successfully", user, username: user.username });
    } catch (error) {
        console.error("Registration error:", error);
        res.json({ message: error.message });
    }
})

export default router;