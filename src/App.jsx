import { useState } from "react";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className={isDark ? "app-container" : "app-container dark"}>
      <header className="app-header">
        <h1>💰 Budget Tracker</h1>
        {/* TODO: onClick powinien przełączać isDark */}
        <button onClick={() => {setIsDark(!isDark)}} className="btn btn-dark-toggle">Dark Mode</button>
      </header>

      <main>
        <Dashboard />
      </main>
    </div>
  );
}

export default App;
