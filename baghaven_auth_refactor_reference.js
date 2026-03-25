/**
 * BagHaven Secure Authentication Refactor
 * 
 * This file contains the refactored, professionally secure version of your 
 * authentication models, controllers, and middleware.
 * 
 * Instructions:
 * 1. Copy the respective sections into your existing files.
 * 2. Install necessary dependencies: npm install bcrypt nodemailer dotenv
 * 3. Set up environment variables (.env) for sensitive data.
 */

// ==========================================
// 1. User Model (Suggested: models/UserModel.js)
// ==========================================
const mongoose = require('mongoose');

const UserModelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
    },
    phone: {
        type: String,
        required: [true, "Phone number is required"],
        match: [/^\d{10}$/, 'Phone number must be exactly 10 digits']
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"]
    },
    address: {
        type: String,
        required: [true, "Address is required"]
    },
    city: {
        type: String,
        required: [true, "City is required"]
    }
}, { timestamps: true });

// module.exports = mongoose.model("user", UserModelSchema);


// ==========================================
// 2. User Controller (Suggested: controllers/UserController.js)
// ==========================================
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'jankisutariya14@gmail.com',
        pass: 'YOUR_APP_PASSWORD' // Use environment variables for secrets!
    }
});

/* --- REGISTER --- */
exports.Register = async (req, res) => {
    try {
        const { email, password, name, phone, address, city } = req.body;

        if (!email || !password || !name || !phone || !address || !city) {
            return res.status(400).json({ status: "All fields are required" });
        }

        const userExists = await UserModel.findOne({ email });
        if (userExists) {
            return res.status(400).json({ status: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const data = await UserModel.create({
            name, email, phone, address, city,
            password: hashedPassword
        });

        res.status(201).json({ 
            status: "User Created Successfully",
            data: { id: data._id, name: data.name, email: data.email }
        });
    } catch (error) {
        res.status(500).json({ status: "Error during registration", error: error.message });
    }
};

/* --- LOGIN (Sends OTP with Expiry) --- */
exports.Login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ status: "Account not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ status: "Invalid credentials" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minute expiry

        req.session.otpData = { 
            userId: user._id, 
            otp: otp, 
            email: email,
            expiry: otpExpiry,
            type: 'login' 
        };

        let mailOptions = {
            from: 'jankisutariya14@gmail.com',
            to: email,
            subject: 'Secure Login OTP - BagHaven',
            text: `Your OTP is ${otp}. It will expire in 5 minutes.`
        };

        transporter.sendMail(mailOptions, (error) => {
            if (error) return res.status(500).json({ status: "Failed to send OTP", error });
            res.status(200).json({ status: "OTP sent to your email" });
        });

    } catch (error) {
        res.status(500).json({ status: "Server Error", error: error.message });
    }
};

/* --- VERIFY OTP --- */
exports.VerifyOTP = async (req, res) => {
    const sessionData = req.session.otpData;

    if (!sessionData || sessionData.type !== 'login') {
        return res.status(400).json({ status: "No active login attempt found" });
    }

    if (Date.now() > sessionData.expiry) {
        req.session.otpData = null;
        return res.status(400).json({ status: "OTP has expired" });
    }

    if (parseInt(req.body.otp) === sessionData.otp) {
        req.session.userId = sessionData.userId;
        req.session.otpData = null; 

        res.status(200).json({
            status: "Success",
            message: "Verify successful",
            userId: sessionData.userId
        });
    } else {
        res.status(400).json({ status: "Invalid OTP" });
    }
};


// ==========================================
// 3. Admin Controller (Suggested: controllers/AdminController.js)
// ==========================================
const ADMIN_EMAIL = "admin@baghaven.com"; // Use process.env.ADMIN_EMAIL
const ADMIN_PASSWORD = "admin123";      // Use process.env.ADMIN_PASSWORD

exports.adminLogin = (req, res) => {
    const { email, password } = req.body;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        req.session.role = 'admin';

        req.session.save((err) => {
            if (err) return res.status(500).json({ status: "Session error" });
            return res.json({ success: true, message: "Welcome back, Admin" });
        });
    } else {
        res.status(401).json({ success: false, message: "Unauthorized credentials" });
    }
};


// ==========================================
// 4. Auth Middleware (Suggested: middleware/auth.js)
// ==========================================
exports.isAdmin = (req, res, next) => {
    if (req.session && req.session.isAdmin) {
        return next();
    }
    return res.status(403).json({ success: false, message: "Admin access required" });
};

exports.isUser = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    }
    return res.status(401).json({ success: false, message: "Please login first" });
};
