import React from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./css/customStyle.css";
import App from "./App";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


const root = createRoot(document.getElementById("root"));
root.render(<App />);
