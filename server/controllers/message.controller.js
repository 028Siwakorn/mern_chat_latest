const MessageModel = require("../models/Message");
const User = require("../models/User");
const cloudinary = require("../configs/cloudinary");

const { getReceiverSocketId, io } = require("../lib/socket");

exports.getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({
      _id: { $ne: loggedInUserId },
    }).select("-password");
    res.status(200).json(filteredUsers);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error while getting users info" });
  }
};

exports.getMessage = async (req, res) => {
  try {
    const myId = req.user._id;
    const { id: userToChat } = req.params;
    const messages = await MessageModel.find({
      $or: [
        {
          senderId: myId,
          recipientId: userToChat,
        },
        {
          senderId: userToChat,
          recipientId: myId,
        },
      ],
    });
    res.json(messages);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal Server Error while getting message" });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { id: recipientId } = req.params;
    if (!recipientId) {
      return res.status(400).json({ message: "Recipient Id is missing" });
    }
    const senderId = req.user._id;
    const { text, image } = req.body;

    let imageUrl = "";
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = await MessageModel.create({
      senderId,
      recipientId,
      text,
      image: imageUrl,
    });

    // Emit socket event for realtime delivery
    const receiverSocketId = getReceiverSocketId(recipientId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.json(newMessage);
  } catch (error) {
    console.error("sendMessage error:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error while sending message" });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const { id: messageId } = req.params;
    const userId = req.user._id;

    const message = await MessageModel.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    // Only the sender can delete their own message
    if (message.senderId.toString() !== userId.toString()) {
      return res
        .status(403)
        .json({ message: "You can only delete your own messages" });
    }

    // If message has a cloudinary image, delete it too
    if (message.image) {
      try {
        const publicId = message.image.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(publicId);
      } catch (err) {
        console.error("Failed to delete image from cloudinary:", err);
      }
    }

    await MessageModel.findByIdAndDelete(messageId);

    // Notify the other user in realtime
    const receiverSocketId = getReceiverSocketId(
      message.recipientId.toString()
    );
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("messageDeleted", { messageId });
    }

    // Also notify sender's other tabs/devices
    const senderSocketId = getReceiverSocketId(message.senderId.toString());
    if (senderSocketId) {
      io.to(senderSocketId).emit("messageDeleted", { messageId });
    }

    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    console.error("deleteMessage error:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error while deleting message" });
  }
};
