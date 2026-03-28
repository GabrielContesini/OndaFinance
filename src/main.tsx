import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/app/App";
import "@/styles/globals.css";

const el = document.getElementById("root");
if (!el) {
  throw new Error('Elemento raiz "#root" não encontrado.');
}

createRoot(el).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
