import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Library from "./pages/Library"; // Note: Filename capitalization matters!
import Home from "./pages/home";
import Inventory from "./pages/inventory";
import Detail from "./pages/detail";

// Styles
import "./styles/library.css";

// Assets for Inventory Initial State
import proteinIcon from "./assets/images/protein.png";
import condimentIcon from "./assets/images/condiment.png";
import grainIcon from "./assets/images/grain.png";

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.body.classList.toggle("dark-theme");
  };

  // --- 1. LIFTED INVENTORY STATE ---
  const [inventoryItems, setInventoryItems] = useState([
    { id: 1, name: "Eggs", qty: "12", category: "protein", icon: proteinIcon },
    {
      id: 2,
      name: "Gochujang",
      qty: "1 jar",
      category: "condiment",
      icon: condimentIcon,
    },
    { id: 3, name: "Rice", qty: "5 lbs", category: "grain", icon: grainIcon },
  ]);

  const addToInventory = (newItem) => {
    setInventoryItems([...inventoryItems, newItem]);
  };

  const deleteFromInventory = (id) => {
    setInventoryItems(inventoryItems.filter((item) => item.id !== id));
  };
  // --------------------------------

  return (
    <Router>
      <div className={`app-container ${isDark ? "dark-theme" : "light-theme"}`}>
        <Navbar isDarkMode={isDark} toggleDarkMode={toggleDarkMode} />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/detail/:id" element={<Detail />} />

            {/* 2. PASS STATE & FUNCTIONS AS PROPS */}
            <Route
              path="/inventory"
              element={
                <Inventory
                  items={inventoryItems}
                  onAdd={addToInventory}
                  onDelete={deleteFromInventory}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
