import { create } from "zustand";

export const THEMES = [
  {
    name: "Light",
    colors: ["#570df8", "#f000b8", "#37cdbe", "#191D24"],
    primary: "#570df8",
  },
  {
    name: "Dark",
    colors: ["#661AE6", "#D926AA", "#1FB2A5", "#191D24"],
    primary: "#661AE6",
  },
  {
    name: "Cupcake",
    colors: ["#65c3c8", "#ef9fbc", "#eeaf3a", "#291334"],
    primary: "#65c3c8",
  },
  {
    name: "Bumblebee",
    colors: ["#e0a82e", "#f9d72f", "#181830", "#ffffff"],
    primary: "#e0a82e",
  },
  {
    name: "Emerald",
    colors: ["#66cc8a", "#377cfb", "#ea5234", "#333c4d"],
    primary: "#66cc8a",
  },
  {
    name: "Corporate",
    colors: ["#4b6bfb", "#7b92b2", "#67cba0", "#181a2f"],
    primary: "#4b6bfb",
  },
  {
    name: "Synthwave",
    colors: ["#e779c1", "#58c7f3", "#f3cc30", "#20134e"],
    primary: "#e779c1",
  },
  {
    name: "Retro",
    colors: ["#ef9995", "#a4cbb4", "#ebdc99", "#282425"],
    primary: "#ef9995",
  },
  {
    name: "Cyberpunk",
    colors: ["#ff7598", "#75d1f0", "#c07eec", "#343232"],
    primary: "#ff7598",
  },
  {
    name: "Valentine",
    colors: ["#e96d7b", "#a991f7", "#88e3c2", "#af4670"],
    primary: "#e96d7b",
  },
  {
    name: "Halloween",
    colors: ["#f28c18", "#6d3a9c", "#51a800", "#212121"],
    primary: "#f28c18",
  },
  {
    name: "Garden",
    colors: ["#5c7f67", "#ecf4e7", "#fae5e5", "#324322"],
    primary: "#5c7f67",
  },
  {
    name: "Forest",
    colors: ["#1eb854", "#1db88e", "#1db8ab", "#19362d"],
    primary: "#1eb854",
  },
  {
    name: "Aqua",
    colors: ["#09ecf3", "#966fb3", "#ffe999", "#3b8ea5"],
    primary: "#09ecf3",
  },
  {
    name: "Lofi",
    colors: ["#808080", "#e5e5e5", "#242424", "#0d0d0d"],
    primary: "#808080",
  },
  {
    name: "Pastel",
    colors: ["#d1c1d7", "#f6cbd1", "#b4e9d6", "#70acc7"],
    primary: "#d1c1d7",
  },
  {
    name: "Fantasy",
    colors: ["#6e0b75", "#007ebd", "#f8860d", "#1f2937"],
    primary: "#6e0b75",
  },
  {
    name: "Wireframe",
    colors: ["#b8b8b8", "#b8b8b8", "#b8b8b8", "#ebebeb"],
    primary: "#b8b8b8",
  },
  {
    name: "Black",
    colors: ["#343232", "#343232", "#343232", "#000000"],
    primary: "#343232",
  },
  {
    name: "Luxury",
    colors: ["#ffffff", "#152747", "#513448", "#171618"],
    primary: "#ffffff",
  },
  {
    name: "Dracula",
    colors: ["#ff79c6", "#bd93f9", "#ffb86c", "#282a36"],
    primary: "#ff79c6",
  },
  {
    name: "Cmyk",
    colors: ["#45AEEE", "#E8488A", "#FFF232", "#1a1a1a"],
    primary: "#45AEEE",
  },
  {
    name: "Autumn",
    colors: ["#8C0327", "#D85251", "#D59B6A", "#f1f1f1"],
    primary: "#8C0327",
  },
  {
    name: "Business",
    colors: ["#1C4E80", "#7E909A", "#EA6951", "#202020"],
    primary: "#1C4E80",
  },
  {
    name: "Acid",
    colors: ["#FF00FF", "#FF00FF", "#FF00FF", "#111111"],
    primary: "#FF00FF",
  },
  {
    name: "Lemonade",
    colors: ["#519903", "#E9E92E", "#FDF8BA", "#ffffff"],
    primary: "#519903",
  },
  {
    name: "Night",
    colors: ["#38bdf8", "#818cf8", "#f472b6", "#0f172a"],
    primary: "#38bdf8",
  },
  {
    name: "Coffee",
    colors: ["#20161F", "#3D4451", "#C59f60", "#120C12"],
    primary: "#C59f60",
  },
  {
    name: "Winter",
    colors: ["#047AFF", "#463AA1", "#C149AD", "#E2E8F0"],
    primary: "#047AFF",
  },
  {
    name: "Dim",
    colors: ["#9ABA53", "#A88DCD", "#7EBBBC", "#2A303C"],
    primary: "#9ABA53",
  },
  {
    name: "Nord",
    colors: ["#5E81AC", "#81A1C1", "#88C0D0", "#2E3440"],
    primary: "#5E81AC",
  },
  {
    name: "Sunset",
    colors: ["#ff7b5c", "#a8a29e", "#1c1917", "#13161b"],
    primary: "#ff7b5c",
  },
];

// โหลด theme จาก localStorage ถ้าไม่มีให้ใช้ Sunset ตามแอปหลัก
const savedThemeName = localStorage.getItem("chat-theme") || "Sunset";
const defaultTheme = THEMES.find((t) => t.name === savedThemeName) || THEMES.find((t) => t.name === "Sunset");

export const useThemeStore = create((set) => ({
  activeTheme: defaultTheme,
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme.name);
    
    // ตั้งค่า data-theme ให้กับ <html> สำหรับ DaisyUI
    document.documentElement.setAttribute("data-theme", theme.name.toLowerCase());
    
    set({ activeTheme: theme });
  },
  initTheme: () => {
    document.documentElement.setAttribute("data-theme", defaultTheme.name.toLowerCase());
  }
}));
