const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const { body } = require("express-validator");
const validate = require("../middleware/validateMiddleware");


// Register User
router.post(
    "/register",

    [
        body("name")
            .notEmpty()
            .withMessage("Name is required"),

        body("email")
            .isEmail()
            .withMessage("Valid email is required"),

        body("password")
            .isLength({ min: 6 })
            .withMessage("Password must be at least 6 characters")
    ],

    validate,
    registerUser
);


// Login User
router.post(
    "/login",

    [
        body("email")
            .isEmail()
            .withMessage("Valid email is required"),

        body("password")
            .notEmpty()
            .withMessage("Password is required")
    ],

    validate,
    loginUser
);


// Logout
router.post("/logout", (req, res) => {

    res.json({
        message: "Logout successful"
    });

});


module.exports = router;