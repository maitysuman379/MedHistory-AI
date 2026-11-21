import React from "react";

// Pages
import Home from "./pages/Home/Home";

// Global application styles
import "./App.css";

/**
 * Root Application Component
 *
 * Responsible for rendering the main application page.
 */
function App() {
  return (
    <div className="app">
      <Home />
    </div>
  );
}

export default App;
