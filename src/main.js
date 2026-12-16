import React from "react";
import { createRoot } from "react-dom/client";
import { createApp } from "./app.js";
import "./style.css";
import "./fonts.css";

// Let CSS handle font display even when a download fails.
const App = createApp(React, import.meta.env.BASE_URL);
createRoot(document.getElementById("root")).render(React.createElement(App));
