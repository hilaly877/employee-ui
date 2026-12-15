import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Import Bootstrap CSS and JavaScript so Bootstrap components (alerts, tables, etc.) work
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./index.css";

import App from "./App.tsx";

// Mount the React app inside the <div id="root"> element in index.html
// StrictMode helps catch common bugs during development
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
