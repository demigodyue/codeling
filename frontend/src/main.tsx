import "@fontsource-variable/atkinson-hyperlegible-mono";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/plus-jakarta-sans";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { startSmooth } from "./motion/smooth";
import "./style.css";
import "./motion.css";
import "./site.css";

startSmooth();
createRoot(document.getElementById("root")!).render(<App />);

// tests/run.mjs uses this to check every answer with the real engine.
if (import.meta.env.DEV) import("./run").then(({ run }) => Object.assign(window, { __run: run }));
if (import.meta.env.PROD && "serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
