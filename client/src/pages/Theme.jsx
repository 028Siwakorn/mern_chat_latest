import React from "react";
import { Send } from "lucide-react";
import { THEMES, useThemeStore } from "../store/useThemeStore";

const Theme = () => {
  const { activeTheme, setTheme } = useThemeStore();

  return (
    <div className="min-h-screen flex flex-col font-sans bg-base-100 text-base-content">
      {/* --- Main Content --- */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-10">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Section: Theme Selector */}
          <div>
            <h1 className="text-2xl font-semibold mb-1 text-base-content">Theme</h1>
            <p className="text-base-content/60 text-sm mb-6">
              Choose a theme for your chat interface
            </p>

            {/* Grid แสดง Themes */}
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4">
              {THEMES.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setTheme(theme)}
                  className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${
                    activeTheme.name === theme.name
                      ? "bg-base-content/10 ring-2 ring-primary"
                      : "hover:bg-base-content/5"
                  }`}
                >
                  {/* กล่องสี 4 สี (Preview Theme) */}
                  <div className="w-full h-8 rounded-lg overflow-hidden flex shadow-sm">
                    <div
                      className="flex-1"
                      style={{ backgroundColor: theme.colors[0] }}
                    ></div>
                    <div
                      className="flex-1"
                      style={{ backgroundColor: theme.colors[1] }}
                    ></div>
                    <div
                      className="flex-1"
                      style={{ backgroundColor: theme.colors[2] }}
                    ></div>
                    <div
                      className="flex-1"
                      style={{ backgroundColor: theme.colors[3] }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-base-content/80">
                    {theme.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Section: Preview */}
          <div>
            <h2 className="text-xl font-semibold mb-4 text-base-content">Preview</h2>

            {/* กล่องครอบ Preview ใหญ่ */}
            <div className="bg-base-200 border border-base-300 rounded-2xl p-6 lg:p-10 flex justify-center items-center shadow-sm">
              {/* หน้าต่าง Chat จำลอง */}
              <div className="w-full max-w-lg bg-base-100 rounded-xl border border-base-300 shadow-lg overflow-hidden flex flex-col">
                {/* แถบด้านบนของ Chat */}
                <div className="flex items-center gap-3 p-4 border-b border-base-300 bg-base-200">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-primary-content font-medium bg-primary"
                  >
                    J
                  </div>
                  <div>
                    <div className="font-medium text-base-content text-sm">
                      John Doe
                    </div>
                    <div className="text-xs text-base-content/60">Online</div>
                  </div>
                </div>

                {/* พื้นที่แชท (ข้อความ) */}
                <div className="p-4 space-y-4 min-h-[200px] flex flex-col justify-end">
                  {/* ข้อความฝั่งคนอื่น (ซ้าย) */}
                  <div className="flex flex-col gap-1 items-start">
                    <div className="bg-base-300 text-base-content px-4 py-2.5 rounded-2xl rounded-tl-none text-sm max-w-[85%]">
                      Hey! How's it going?
                    </div>
                    <span className="text-[10px] text-base-content/40 ml-1">
                      12:00 PM
                    </span>
                  </div>

                  {/* ข้อความฝั่งเรา (ขวา) */}
                  <div className="flex flex-col gap-1 items-end">
                    <div
                      className="text-primary-content bg-primary px-4 py-2.5 rounded-2xl rounded-tr-none text-sm max-w-[85%] shadow-sm"
                    >
                      I'm doing great! Just working on some new features.
                    </div>
                    <span className="text-[10px] text-base-content/40 mr-1">
                      12:00 PM
                    </span>
                  </div>
                </div>

                {/* กล่องพิมพ์ข้อความ */}
                <div className="p-4 bg-base-200 border-t border-base-300 flex gap-2">
                  <input
                    type="text"
                    placeholder="This is a preview"
                    disabled
                    className="flex-1 bg-base-100 border border-base-300 rounded-lg px-4 text-sm text-base-content/80 placeholder-base-content/40 focus:outline-none"
                  />
                  <button
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-primary-content bg-primary transition-colors hover:opacity-90"
                  >
                    <Send className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Theme;
