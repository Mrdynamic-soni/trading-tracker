import { useState, useEffect } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("trading-auth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (password) => {
    let user = null;
    if (password === import.meta.env.VITE_SAURABH_PASSWORD) {
      user = "Saurabh";
    } else if (password === import.meta.env.VITE_RITIK_PASSWORD) {
      user = "Ritik";
    }

    if (user) {
      localStorage.setItem("trading-auth", "true");
      localStorage.setItem("trading-user", user);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("trading-auth");
    localStorage.removeItem("trading-user");
  };

  return (
    <div className="app">
      {!isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
