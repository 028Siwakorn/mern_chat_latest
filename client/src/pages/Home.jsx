import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  MessageSquare,
  Users,
  X,
  Send,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { useUIStore } from "../store/useUIStore";
import { formatMessageTime } from "../lib/utils";

const Home = () => {
  const {
    getUsers,
    setSelectedUser,
    selectedUser,
    users,
    subscribeToMessages,
    unsubscribeFromMessages,
    getMessage,
    messages,
    sendMessage,
    deleteMessage,
    isTyping,
  } = useChatStore();

  const { authUser, onlineUsers, socket } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [text, setText] = useState("");

  // Image preview & refs
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const messageEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Navbar hide-on-scroll
  const lastScrollTop = useRef(0);
  const { setNavbarHidden } = useUIStore();

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessage(selectedUser._id);
      subscribeToMessages();
    }
    return () => unsubscribeFromMessages();
  }, [
    selectedUser?._id,
    getMessage,
    subscribeToMessages,
    unsubscribeFromMessages,
  ]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Scroll handler for hiding navbar
  const handleMessagesScroll = useCallback(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const scrollTop = container.scrollTop;
    if (scrollTop > lastScrollTop.current && scrollTop > 50) {
      setNavbarHidden(true);
    } else {
      setNavbarHidden(false);
    }
    lastScrollTop.current = scrollTop;
  }, [setNavbarHidden]);

  // Reset navbar visibility when leaving this page
  useEffect(() => {
    return () => setNavbarHidden(false);
  }, [setNavbarHidden]);

  // Image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Typing indicator logic
  const handleTyping = (e) => {
    setText(e.target.value);

    if (!socket || !selectedUser) return;

    socket.emit("typing", { recipientId: selectedUser._id });

    // Clear previous timeout
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    // Stop typing after 1.5s of no input
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", { recipientId: selectedUser._id });
    }, 1500);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    // Stop typing indicator immediately on send
    if (socket && selectedUser) {
      socket.emit("stopTyping", { recipientId: selectedUser._id });
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    }

    try {
      await sendMessage({
        text: text.trim(),
        image: imagePreview,
      });
      setText("");
      removeImage();
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (!window.confirm("Delete this message?")) return;
    await deleteMessage(messageId);
  };

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-base-100 text-base-content">

      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR */}
        <aside className="w-72 md:w-80 bg-base-200 border-r border-base-300 flex flex-col shrink-0">
          <div className="p-5 border-b border-base-300">
            <div className="flex items-center gap-2 text-base-content font-medium mb-4">
              <Users className="w-5 h-5" />
              <span>Contacts</span>
            </div>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={showOnlineOnly}
                  onChange={() => setShowOnlineOnly(!showOnlineOnly)}
                />
                <div
                  className={`block w-10 h-6 rounded-full transition-colors ${showOnlineOnly ? "bg-primary" : "bg-base-300"}`}
                ></div>
                <div
                  className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${showOnlineOnly ? "translate-x-4" : "translate-x-0"}`}
                ></div>
              </div>
              <span className="text-sm text-base-content/60 group-hover:text-base-content/80">
                Show online only{" "}
                <span className="text-success">
                  ({Math.max(0, onlineUsers.length - 1)} online)
                </span>
              </span>
            </label>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredUsers.map((user) => (
              <button
                key={user._id}
                onClick={() => setSelectedUser(user)}
                className={`w-full p-4 flex items-center gap-3 transition-all hover:bg-base-300/50 ${selectedUser?._id === user._id ? "bg-base-300 border-r-2 border-primary" : ""}`}
              >
                <div className="relative">
                  <img
                    src={
                      user.profilePic ||
                      "https://us-fbcloud.net/quiz/data/49/49900.qst1.question.jpg"
                    }
                    className="size-12 rounded-full object-cover"
                    alt=""
                  />
                  {onlineUsers.includes(user._id) && (
                    <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full border-2 border-base-200"></span>
                  )}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-base-content">{user.fullname}</div>
                  <div className="text-[10px] text-base-content/40 uppercase">
                    {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* MAIN AREA */}
        <main className="flex-1 flex flex-col bg-base-100">
          {!selectedUser ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 animate-pulse">
                <MessageSquare className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Select a contact to start</h2>
              <p className="text-base-content/60 text-sm">Choose a conversation from the sidebar</p>
            </div>
          ) : (
            <>
              {/* HEADER */}
              <header className="h-[73px] px-6 bg-base-200/50 border-b border-base-300 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={
                        selectedUser.profilePic ||
                        "https://www.marumura.com/wp-content/uploads/2023/05/anime-child-character.jpg"
                      }
                      className="size-10 rounded-full"
                      alt=""
                    />
                    {onlineUsers.includes(selectedUser._id) && (
                      <span className="absolute bottom-0 right-0 size-2.5 bg-success rounded-full border-2 border-base-200"></span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-base-content">{selectedUser.fullname}</h3>
                    {isTyping ? (
                      <span className="text-[10px] text-primary font-medium animate-pulse">
                        Typing...
                      </span>
                    ) : (
                      <span className="text-[10px] text-base-content/40 uppercase">
                        {onlineUsers.includes(selectedUser._id)
                          ? "Online"
                          : "Offline"}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="p-2 rounded-lg hover:bg-base-content/10 transition-colors"
                >
                  <X className="size-5 text-base-content/60" />
                </button>
              </header>

              {/* MESSAGES */}
              <div
                ref={messagesContainerRef}
                onScroll={handleMessagesScroll}
                className="flex-1 overflow-y-auto p-4 space-y-4"
              >
                {messages.map((message) => {
                  if (!message) return null;
                  const isMine = message.senderId === authUser?._id;
                  return (
                    <div
                      key={message._id}
                      className={`flex ${isMine ? "justify-end" : "justify-start"} group`}
                    >
                      <div
                        className={`max-w-[75%] flex flex-col ${isMine ? "items-end" : "items-start"}`}
                      >
                        <div className="relative">
                          <div
                            className={`px-4 py-2 rounded-2xl text-sm ${isMine ? "bg-primary rounded-tr-none text-primary-content" : "bg-base-300 rounded-tl-none border border-base-300 text-base-content"}`}
                          >
                            {message.image && (
                              <img
                                src={message.image}
                                alt="Attachment"
                                className="max-w-[250px] rounded-lg mb-2 shadow-lg cursor-pointer hover:opacity-90 transition-opacity"
                                onClick={() => window.open(message.image, "_blank")}
                              />
                            )}
                            {message.text && (
                              <p className="whitespace-pre-wrap">
                                {message.text}
                              </p>
                            )}
                          </div>

                          {/* Delete button — only for own messages */}
                          {isMine && (
                            <button
                              onClick={() => handleDeleteMessage(message._id)}
                              className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-error/20 text-base-content/40 hover:text-error"
                              title="Delete message"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          )}
                        </div>
                        {message.createdAt && (
                          <span className="text-[10px] text-base-content/40 mt-1">
                            {formatMessageTime(message.createdAt)}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
                {/* Typing indicator bubble */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-base-300 rounded-2xl rounded-tl-none border border-base-300 px-4 py-3 flex items-center gap-1">
                      <span className="size-2 bg-base-content/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="size-2 bg-base-content/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="size-2 bg-base-content/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                )}
                <div ref={messageEndRef} />
              </div>

              {/* INPUT AREA */}
              <div className="p-4 bg-base-100 border-t border-base-300 shrink-0">
                {/* Image Preview */}
                {imagePreview && (
                  <div className="mb-3 flex items-center gap-2">
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="size-20 object-cover rounded-lg border border-base-content/10"
                      />
                      <button
                        onClick={removeImage}
                        className="absolute -top-1.5 -right-1.5 size-5 bg-error rounded-full flex items-center justify-center shadow-lg hover:bg-error/80 transition-colors"
                      >
                        <X className="size-3 text-error-content" />
                      </button>
                    </div>
                  </div>
                )}

                <form
                  onSubmit={handleSendMessage}
                  className="max-w-4xl mx-auto flex items-center gap-2"
                >
                  <div className="flex-1 flex items-center gap-2 bg-base-200 rounded-xl px-4 py-2 border border-base-300 focus-within:border-primary/50 transition-colors">
                    {/* Image picker button */}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={fileInputRef}
                      onChange={handleImageChange}
                    />
                    <button
                      type="button"
                      className={`text-base-content/60 hover:text-primary transition-colors ${imagePreview ? "text-primary" : ""}`}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <ImageIcon className="size-5" />
                    </button>

                    <input
                      type="text"
                      className="flex-1 bg-transparent border-none focus:outline-none text-sm py-1 text-base-content placeholder-base-content/40"
                      placeholder="Type a message..."
                      value={text}
                      onChange={handleTyping}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!text.trim() && !imagePreview}
                    className="size-10 bg-primary hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all active:scale-95"
                  >
                    <Send className="size-5 text-primary-content" />
                  </button>
                </form>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
