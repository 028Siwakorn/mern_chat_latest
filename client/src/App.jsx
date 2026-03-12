import { BrowserRouter } from "react-router";
import Router from "./routes/Router";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import { useUIStore } from "./store/useUIStore";
import { useThemeStore } from "./store/useThemeStore";
import { useEffect } from "react";

const App = () => {
  const { navbarHidden } = useUIStore();
  const { initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <div>
      <BrowserRouter>
        <div
          className="transition-all duration-300 ease-in-out overflow-hidden"
          style={{
            maxHeight: navbarHidden ? "0px" : "80px",
            opacity: navbarHidden ? 0 : 1,
          }}
        >
          <Navbar />
        </div>
        <Router />
        <Toaster />
      </BrowserRouter>
    </div>
  );
};

export default App;
