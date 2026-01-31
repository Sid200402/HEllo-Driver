import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { loadSiteSettings } from "@/lib/utils/siteSettings";

// Load site settings on app initialization
loadSiteSettings();

createRoot(document.getElementById("root")!).render(<App />);
