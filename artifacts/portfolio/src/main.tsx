import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

try {
  const savedLanguage =
    localStorage.getItem("portfolio_lang") === "ar" ? "ar" : "en";
  document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = savedLanguage;
} catch {
  document.documentElement.dir = "ltr";
  document.documentElement.lang = "en";
}

createRoot(document.getElementById("root")!).render(<App />);

// Warm the Arabic faces once the page is idle, so switching language doesn't
// flash the fallback font. The files are cached for the next visit too.
window.addEventListener("load", () => {
  window.setTimeout(() => {
    for (const face of ["500 1em Alexandria", "800 1em Alexandria", "400 1em 'IBM Plex Sans Arabic'", "500 1em 'IBM Plex Sans Arabic'", "600 1em 'IBM Plex Sans Arabic'"]) {
      document.fonts?.load(face, "\u0639").catch(() => {});
    }
  }, 2000);
});
