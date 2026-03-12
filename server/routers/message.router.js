const express = require("express");
const router = express.Router();

const {
  getUsersForSidebar,
  sendMessage,
  getMessage,
  deleteMessage,
} = require("../controllers/message.controller");
const { protectedRoute } = require("../middlewares/auth");

router.get("/users", protectedRoute, getUsersForSidebar);
router.get("/:id", protectedRoute, getMessage);
router.post("/send/:id", protectedRoute, sendMessage);
router.delete("/delete/:id", protectedRoute, deleteMessage);

module.exports = router;
