const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


/* ==========================================
   REGISTER USER
========================================== */

router.post("/register", async (req, res) => {
  try {

    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please enter all fields",
      });
    }


    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }


    // Encrypt password
    const hashedPassword = await bcrypt.hash(password, 10);


    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });


    res.status(201).json({
      message: "User Registered Successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });


  } catch (error) {

    console.error("REGISTER ERROR:", error.message);

    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });

  }
});



/* ==========================================
   LOGIN USER
========================================== */

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;


    // Validate input
    if (!email || !password) {

      return res.status(400).json({
        message: "Please enter email and password",
      });

    }


    // Find user
    const user = await User.findOne({ email });


    if (!user) {

      return res.status(400).json({
        message: "Invalid Email or Password",
      });

    }



    // Compare password

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );


    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid Email or Password",
      });

    }



    // Check JWT Secret

    if (!process.env.JWT_SECRET) {

      return res.status(500).json({
        message: "JWT Secret is missing in .env file",
      });

    }



    // Generate token

    const token = jwt.sign(

      {
        id: user._id,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "1d",
      }

    );



    res.status(200).json({

      message: "Login Successful",

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

      },

    });



  } catch (error) {


    console.error("LOGIN ERROR:", error.message);


    res.status(500).json({

      message: error.message,

    });


  }

});





/* ==========================================
   GET LOGGED-IN USER
========================================== */


router.get("/me", authMiddleware, async (req, res) => {


  try {


    const user = await User
      .findById(req.user.id)
      .select("-password");



    if (!user) {

      return res.status(404).json({

        message: "User not found",

      });

    }



    res.status(200).json(user);



  } catch (error) {


    console.error("ME ROUTE ERROR:", error.message);



    res.status(500).json({

      message: error.message,

    });


  }


});



module.exports = router;
