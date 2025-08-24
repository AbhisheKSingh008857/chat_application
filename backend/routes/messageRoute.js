const express = require("express");
const { isAuthenticated } = require("../middleware/isAuthenticated.js"); 
const {sendMessage, getMessage} = require("../controllers/messageController.js");
const router = express.Router();

router.route("/send/:id").post(isAuthenticated, sendMessage);
router.route("/:id").get(isAuthenticated,getMessage);

module.exports = router;