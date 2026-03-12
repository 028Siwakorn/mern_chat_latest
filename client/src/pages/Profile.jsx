import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Settings,
  User,
  LogOut,
  Camera,
  Mail,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import toast from "react-hot-toast";

const Profile = () => {
  const { authUser, updateProfile, isUpdatingProfile } = useAuthStore();
  
  // State สำหรับเก็บชื่อที่แก้ไข เริ่มต้นจากชื่อเดิมของ User
  const [fullName, setFullName] = useState(authUser?.fullname || "");
  const fileInputRef = useRef(null);

  // คำนวณวันที่สมัครสมาชิก
  const memberSince = authUser?.createdAt
    ? new Date(authUser.createdAt).toISOString().split("T")[0]
    : "N/A";

  // ฟังก์ชันอัปโหลดรูปภาพ
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Image = reader.result;
      // อัปเดตรูปภาพทันทีเมื่อเลือกเสร็จ
      await updateProfile({ profilePic: base64Image });
    };
    reader.readAsDataURL(file);
  };

  // Auto-Save Effect สำหรับชื่อผู้ใช้ (Debounce 1 วินาที)
  useEffect(() => {
    // ถ้าชื่อว่าง หรือชื่อยังเหมือนเดิม ไม่ต้องทำอะไร
    if (!fullName.trim() || fullName === authUser?.fullname) {
      return;
    }

    const timeoutId = setTimeout(async () => {
      await updateProfile({ fullname: fullName.trim() });
    }, 1000); // รอผู้ใช้พิมพ์เสร็จ 1 วินาทีถึงจะอัปเดต

    return () => clearTimeout(timeoutId);
  }, [fullName, authUser?.fullname, updateProfile]);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-base-100 text-base-content">
      {/* --- Main Content --- */}
      <main className="flex-1 overflow-y-auto p-6 flex justify-center items-start pt-10">
        <div className="w-full max-w-2xl bg-base-200 border border-base-300 rounded-3xl p-8 lg:p-12 shadow-sm relative">
          
          {/* Loading Overlay */}
          {isUpdatingProfile && (
            <div className="absolute inset-0 bg-base-200/60 backdrop-blur-sm z-10 flex items-center justify-center rounded-3xl">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          )}

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold mb-1">Profile</h1>
            <p className="text-base-content/60 text-sm">Your profile information</p>
          </div>

          {/* รูป Profile & อัปโหลดรูป */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative mb-4 group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              {/* วงกลมรูปโปรไฟล์ */}
              <div className="w-32 h-32 rounded-full bg-base-300 flex items-center justify-center border-4 border-base-300 overflow-hidden relative">
                {authUser?.profilePic ? (
                  <img
                    src={authUser.profilePic}
                    alt="Profile"
                    className="w-full h-full object-cover transition-opacity group-hover:opacity-60"
                  />
                ) : (
                  <User className="w-16 h-16 text-base-content/60" />
                )}
                {/* Overlay กล้องขึ้นตอน Hover (ถ้ายังไม่มีรูป) หรือจางให้เห็นไอคอน */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${authUser?.profilePic ? '' : 'hidden'}`}>
                  <Camera className="w-8 h-8 text-white/80" />
                </div>
              </div>

              {/* ปุ่มกล้อง (มุมล่างขวา) */}
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-base-300 hover:bg-base-300/80 transition-colors rounded-full flex items-center justify-center border-4 border-base-200 text-base-content/80 hover:text-base-content">
                <Camera className="w-4 h-4" />
              </button>

              {/* Input ใช้งานจริงที่ถูกซ่อนไว้ */}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleImageChange}
                disabled={isUpdatingProfile}
              />
            </div>
            <p className="text-xs text-base-content/60">
              Click the camera icon to update your photo
            </p>
          </div>

          {/* ฟอร์มข้อมูลผู้ใช้ */}
          <div className="space-y-6">
            {/* Full Name (แก้ไขได้) */}
            <div>
              <label className="flex items-center gap-2 text-sm text-base-content/80 mb-2">
                <User className="w-4 h-4 text-base-content/60" />
                Full Name
              </label>
              <div className="flex gap-2 relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  disabled={isUpdatingProfile}
                  className="flex-1 bg-base-100 border border-base-300 rounded-xl px-4 py-3.5 text-base-content focus:outline-none focus:border-primary transition-colors pr-10"
                  placeholder="Enter your full name"
                />
                {/* ไอคอนติ๊กถูกแสดงตอน Save เสร็จ (จะแสดงตอนที่ชื่อตรงกับ authUser) */}
                {fullName === authUser?.fullname && fullName.trim() !== "" && (
                  <CheckCircle2 className="w-5 h-5 text-success absolute right-4 top-1/2 -translate-y-1/2" />
                )}
              </div>
            </div>

            {/* Email Address (อ่านอย่างเดียว แก้ไขไม่ได้) */}
            <div>
              <label className="flex items-center gap-2 text-sm text-base-content/80 mb-2">
                <Mail className="w-4 h-4 text-base-content/60" />
                Email Address
              </label>
              <input
                type="email"
                value={authUser?.email || ""}
                readOnly
                disabled
                className="w-full bg-base-100/50 border border-base-300 rounded-xl px-4 py-3.5 text-base-content/40 cursor-not-allowed transition-colors"
              />
              <p className="text-xs text-base-content/40 mt-2 ml-1">
                Email address cannot be changed.
              </p>
            </div>
          </div>

          {/* ส่วนข้อมูลบัญชี (Account Information) */}
          <div className="mt-10 pt-6 border-t border-base-300">
            <h2 className="text-base font-medium text-base-content mb-4">
              Account Information
            </h2>

            <div className="bg-base-100 rounded-xl border border-base-300 overflow-hidden">
              {/* Member Since */}
              <div className="flex justify-between items-center px-4 py-3 border-b border-base-300">
                <span className="text-sm text-base-content/60">Member Since</span>
                <span className="text-sm text-base-content">
                  {memberSince}
                </span>
              </div>

              {/* Account Status */}
              <div className="flex justify-between items-center px-4 py-3">
                <span className="text-sm text-base-content/60">Account Status</span>
                <span className="text-sm font-medium text-success">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
