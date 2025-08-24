const express = require("express");
const {register,login,logout, getOtherUsers} = require("../controllers/userController.js");
const router = express.Router();
const {isAuthenticated} = require("../middleware/isAuthenticated.js");
const { getMessage } = require("../controllers/messageController"); 
router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/").get(isAuthenticated,getOtherUsers);



module.exports = router;