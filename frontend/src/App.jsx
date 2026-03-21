import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Components
import Login from "./pages/login";
import Navbar from "./components/Navbar";
import Library from "./pages/Library";
import Home from "./pages/home";
import Inventory from "./pages/inventory";
import Detail from "./pages/detail";
import CreateRecipe from "./pages/createRecipe";

// Styles
import "./styles/library.css";

function App() {
  const [isDark, setIsDark] = useState(false);

  // --- AUTHENTICATION STATE ---
  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token"),
  );
  const [user, setUser] = useState(localStorage.getItem("username") || "");

  // --- INVENTORY DATA STATE ---
  const [inventoryItems, setInventoryItems] = useState([]);

  // NEW: Loading and Error states for the Inventory
  const [invLoading, setInvLoading] = useState(true);
  const [invError, setInvError] = useState(null);

  // --- LOGOUT LOGIC (Declared first so useEffect can use it) ---
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setIsAuthenticated(false);
    setUser("");
  };

  // --- 1. INITIAL LOAD & SMART TOKEN CHECK ---
  useEffect(() => {
    const fetchInventory = async () => {
      if (!isAuthenticated) return;

      try {
        setInvError(null);

        // Artificial delay so the loading screen is visible!
        await new Promise((resolve) => setTimeout(resolve, 800));

        const response = await fetch("/api/inventory", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        // The Smart Fix: If the token is expired/invalid, wipe it and log out
        if (response.status === 401 || response.status === 403) {
          console.warn("Session expired. Banishing old token.");
          handleLogout();
          return;
        }

        if (response.ok) {
          const data = await response.json();
          setInventoryItems(data);
        } else {
          setInvError("The pantry doors are jammed.");
        }
      } catch (err) {
        console.error("Failed to fetch inventory:", err);
        setInvError("Failed to connect to the vault.");
      } finally {
        setInvLoading(false); // Stop loading whether success or fail
      }
    };

    fetchInventory();
  }, [isAuthenticated]);

  // Monitor storage changes across tabs
  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(!!localStorage.getItem("token"));
      setUser(localStorage.getItem("username") || "");
    };
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.body.classList.toggle("dark-theme");
  };

  const addToInventory = async (newItem) => {
    try {
      const response = await fetch("/api/inventory", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(newItem),
      });
      if (response.ok) {
        const savedItem = await response.json();
        setInventoryItems([...inventoryItems, savedItem]);
      }
    } catch (err) {
      console.error("Error adding item:", err);
    }
  };

  const deleteFromInventory = async (id) => {
    try {
      const response = await fetch(`/api/inventory/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.ok) {
        setInventoryItems(
          inventoryItems.filter((item) => (item._id || item.id) !== id),
        );
      }
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  return (
    <Router>
      <div className={`app-container ${isDark ? "dark-theme" : "light-theme"}`}>
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/" />
              ) : (
                <Login onLoginSuccess={() => setIsAuthenticated(true)} />
              )
            }
          />

          <Route
            path="/inventory"
            element={
              isAuthenticated ? (
                <>
                  <Navbar
                    isDarkMode={isDark}
                    toggleDarkMode={toggleDarkMode}
                    isLoggedIn={isAuthenticated}
                    username={user}
                    onLogout={handleLogout}
                  />
                  <Inventory
                    items={inventoryItems}
                    onAdd={addToInventory}
                    onDelete={deleteFromInventory}
                    isLoading={invLoading} /* NEW PROP */
                    error={invError} /* NEW PROP */
                  />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/"
            element={
              <>
                <Navbar
                  isDarkMode={isDark}
                  toggleDarkMode={toggleDarkMode}
                  isLoggedIn={isAuthenticated}
                  username={user}
                  onLogout={handleLogout}
                />
                <Home />
              </>
            }
          />

          <Route
            path="/library"
            element={
              <>
                <Navbar
                  isDarkMode={isDark}
                  toggleDarkMode={toggleDarkMode}
                  isLoggedIn={isAuthenticated}
                  username={user}
                  onLogout={handleLogout}
                />
                <Library />
              </>
            }
          />

          {/* CREATE & EDIT RECIPE ROUTE */}
          <Route
            path="/create-recipe"
            element={
              isAuthenticated ? (
                <CreateRecipe inventoryItems={inventoryItems} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/create-recipe/:id"
            element={
              isAuthenticated ? (
                <CreateRecipe inventoryItems={inventoryItems} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* DETAIL ROUTE */}
          <Route
            path="/detail/:id"
            element={
              isAuthenticated ? (
                <>
                  <Navbar
                    isDarkMode={isDark}
                    toggleDarkMode={toggleDarkMode}
                    isLoggedIn={isAuthenticated}
                    username={user}
                    onLogout={handleLogout}
                  />
                  <Detail inventoryItems={inventoryItems} />
                </>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
