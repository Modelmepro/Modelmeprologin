import { App as NativeApp } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { rewriteStoredPublicCopy } from "./lib/publicCopy";
import "./styles.css";

rewriteStoredPublicCopy();

if (Capacitor.isNativePlatform()) {
  void NativeApp.addListener("backButton", ({ canGoBack }) => {
    if (canGoBack) {
      window.history.back();
    } else {
      void NativeApp.exitApp();
    }
  });
}

const root = document.getElementById("root");
if (!root) throw new Error("Root element missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
