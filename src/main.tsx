import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ExpenseSplitterProvider } from "./hooks/ExpenseSplitterContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <ExpenseSplitterProvider>
        <App />
      </ExpenseSplitterProvider>
    </BrowserRouter>
  </React.StrictMode>
);
