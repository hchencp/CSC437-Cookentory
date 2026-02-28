import React, { useState, useEffect } from "react";
import "../styles/inventory.css";

// Import Assets
import proteinIcon from "../assets/images/protein.png";
import vegIcon from "../assets/images/vegetables.png";
import grainIcon from "../assets/images/grain.png";
import condimentIcon from "../assets/images/condiment.png";
import oilIcon from "../assets/images/oil.png";
import chefCat1 from "../assets/images/chef_cat_1.png";
import chefCat2 from "../assets/images/chef_cat_2.png";

// 1. RECEIVE PROPS HERE (items, onAdd, onDelete)
const Inventory = ({ items, onAdd, onDelete }) => {
  // Theme Setup
  useEffect(() => {
    document.body.classList.add("pantry-mode");
    return () => {
      document.body.classList.remove("pantry-mode");
    };
  }, []);

  // 2. FORM STATE (Local state only handles what is being typed)
  const [itemName, setItemName] = useState("");
  const [itemQty, setItemQty] = useState("");
  const [category, setCategory] = useState("protein");

  // Helper map
  const iconMap = {
    protein: proteinIcon,
    vegetable: vegIcon,
    grain: grainIcon,
    condiment: condimentIcon,
    oil: oilIcon,
  };

  // 3. HANDLE ADD ITEM
  const handleAddItem = (e) => {
    e.preventDefault();

    if (!itemName.trim()) {
      alert("Please enter an item name");
      return;
    }

    const newItem = {
      id: Date.now(),
      name: itemName,
      qty: itemQty || "1",
      category: category,
      icon: iconMap[category],
    };

    // Call the PARENT function passed via props
    onAdd(newItem);

    // Reset Form
    setItemName("");
    setItemQty("");
    setCategory("protein");
  };

  return (
    <div className="pantry-page-container">
      <h1 className="page-title">My Kitchen Inventory</h1>

      <div className="layout">
        {/* LEFT PANEL: Add Item Form */}
        <section className="panel px-border px-cut">
          <h3>
            Add New Ingredient
            <span className="panel-sigil" aria-hidden="true">
              ✶
            </span>
          </h3>
          <p className="subtext">
            Enter an item, choose its pouch, and stash it in thy inventory.
          </p>

          <form onSubmit={handleAddItem}>
            {/* ROW 1: Name and Qty (Fixed Grid Layout) */}
            <div className="form-row">
              <div className="input-group">
                <label htmlFor="itemName">Item Name</label>
                <input
                  type="text"
                  id="itemName"
                  placeholder="e.g. Eggs"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label htmlFor="itemQty">Qty</label>
                <input
                  type="text"
                  id="itemQty"
                  placeholder="12"
                  value={itemQty}
                  onChange={(e) => setItemQty(e.target.value)}
                />
              </div>
            </div>

            {/* ROW 2: Category and Button */}
            <div className="form-row-2">
              <div>
                <label htmlFor="itemCategory">Category</label>
                <select
                  id="itemCategory"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="protein">Protein</option>
                  <option value="vegetable">Vegetables</option>
                  <option value="grain">Grains</option>
                  <option value="condiment">Condiments</option>
                  <option value="oil">Oils</option>
                </select>
              </div>

              <div>
                <label>&nbsp;</label>
                <button type="submit" className="btn px-cut">
                  Add Item
                </button>
              </div>
            </div>
          </form>

          {/* Animated Chef Cat */}
          <div className="pet" aria-hidden="true">
            <div className="chef-cat">
              <img className="frame f1" src={chefCat1} alt="Chef Cat Frame 1" />
              <img className="frame f2" src={chefCat2} alt="Chef Cat Frame 2" />
            </div>
          </div>
        </section>

        {/* RIGHT PANEL: Inventory List */}
        <section className="inv-shell px-border px-cut">
          <div className="inv-topbar">
            <div className="hint">✦ Inventory Slots</div>
            <div className="coins">Coins: 0020</div>
          </div>

          <div className="inv-grid">
            {items.length === 0 ? (
              <div
                style={{
                  gridColumn: "span 2",
                  textAlign: "center",
                  padding: "20px",
                  opacity: 0.7,
                }}
              >
                Your pantry is empty.
              </div>
            ) : (
              // 4. MAP THROUGH PROPS.ITEMS
              items.map((item) => (
                <div key={item.id} className="slot px-cut">
                  <div className="icon-wrap px-cut" aria-hidden="true">
                    <img
                      src={item.icon}
                      alt={item.category}
                      className="category-icon"
                    />
                  </div>
                  <div>
                    <p className="name">{item.name}</p>
                    <p className="qty">Qty: {item.qty}</p>
                  </div>
                  {/* 5. CALL ON DELETE PROP */}
                  <button
                    className="del px-cut"
                    onClick={() => onDelete(item.id)}
                    aria-label="Drop Item"
                  >
                    Drop
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Inventory;
