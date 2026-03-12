import React, { useState } from "react";
import {
  MessageSquare,
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  Loader,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/useAuthStore";
import toast from "react-hot-toast";

const Register = () => {
  const { signUp, isSigningUp } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullname.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email))
      return toast.error("Invalid email format");
    if (!formData.password.trim()) return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = validateForm();
    if (success === true) signUp(formData);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans relative bg-base-200">
      {/* --- คอลัมน์ซ้าย: ฟอร์ม Create Account --- */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 pt-24 lg:pt-6">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-2xl mb-5 shadow-sm">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-semibold text-base-content mb-1.5">
              Create Account
            </h1>
            <p className="text-sm text-base-content/60">
              Get started with your free account
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* ชื่อเต็ม (Full Name) */}
            <div>
              <label className="block text-sm font-medium text-base-content/80 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-base-100 border border-base-300 rounded-lg px-4 py-3 text-base-content placeholder-base-content/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  required
                />
              </div>
            </div>

            {/* อีเมล */}
            <div>
              <label className="block text-sm font-medium text-base-content/80 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-base-100 border border-base-300 rounded-lg px-4 py-3 text-base-content placeholder-base-content/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                required
              />
            </div>

            {/* รหัสผ่าน */}
            <div>
              <label className="block text-sm font-medium text-base-content/80 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-base-100 border border-base-300 rounded-lg px-4 py-3 text-base-content placeholder-base-content/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content/80 p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              disabled={isSigningUp}
              type="submit"
              className="w-full bg-primary hover:opacity-90 text-primary-content font-medium py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {isSigningUp ? (
                <>
                  <Loader className="h-5 w-5 animate-spin" />
                  <span>Creating account...</span>
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-base-content/60 mt-8">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-primary hover:underline font-medium ml-1"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* --- คอลัมน์ขวา: พื้นที่ตกแต่ง (Framer Motion Grid) --- */}
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center bg-base-100 p-12">
        <div className="grid grid-cols-3 gap-4 mb-14">
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className="w-24 h-24 rounded-2xl shadow-sm bg-base-200"
              animate={{
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.05, 1], // เพิ่มเอฟเฟกต์เด้งเบาๆ ให้ดูมีชีวิตชีวา
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-base-content mb-4 tracking-wide">
          Join our community
        </h2>
        <p className="text-base-content/60 text-center max-w-[360px] leading-relaxed">
          Connect with friends, share moments, and stay in touch with your loved
          ones.
        </p>
      </div>
    </div>
  );
};

export default Register;
