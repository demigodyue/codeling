import "@fontsource-variable/atkinson-hyperlegible-mono";
import "@fontsource-variable/atkinson-hyperlegible-next";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { run } from "./run";
import "./style.css";

createRoot(document.getElementById("root")!).render(<App />);

// tests/run.mjs uses this to check every answer with the real engine.
if (import.meta.env.DEV) Object.assign(window, { __run: run });
if (import.meta.env.PROD && "serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
