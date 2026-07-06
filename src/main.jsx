import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./app";
import FixedUndNav from "./pages/FixedUndNav";
import "./index.css";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/fixed-underlay-navigation" element={<FixedUndNav />} />
    </Routes>
  </BrowserRouter>,
);
