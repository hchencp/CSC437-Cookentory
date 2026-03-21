import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/inventory.css";

// Import Assets
import proteinIcon from "../assets/images/protein.png";
import vegIcon from "../assets/images/vegetables.png";
import grainIcon from "../assets/images/grain.png";
import condimentIcon from "../assets/images/condiment.png";
import oilIcon from "../assets/images/oil.png";
import chefCat1 from "../assets/images/chef_cat_1.png";
import chefCat2 from "../assets/images/chef_cat_2.png";

// ACCEPT THE NEW PROPS HERE:
const Inventory = ({ items, onAdd, onDelete, isLoading, error }) => {
  // Theme Setup
  useEffect(() => {
    document.body.classList.add("pantry-mode");
    return () => {
      document.body.classList.remove("pantry-mode");
    };
  }, []);

  const [itemName, setItemName] = React.useState("");
  const [itemQty, setItemQty] = React.useState("");
  const [category, setCategory] = React.useState("protein");

  const iconMap = {
    protein: proteinIcon,
    vegetable: vegIcon,
    grain: grainIcon,
    condiment: condimentIcon,
    oil: oilIcon,
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!itemName.trim()) {
      alert("Please enter an item name");
      return;
    }

    const newItem = {
      name: itemName,
      quantity: Number(itemQty) || 1,
      unit: "pcs",
      category: category,
    };

    onAdd(newItem);

    setItemName("");
    setItemQty("");
    setCategory("protein");
  };

  // --- NEW LOADING & ERROR SCREENS ---
  if (isLoading) {
    return (
      <div
        className="pantry-page-container"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <div style={{ textAlign: "center", color: "#f4e6c6" }}>
          <h2 style={{ fontFamily: "Cinzel" }}>Unlocking the Pantry...</h2>
          <p style={{ fontStyle: "italic", opacity: 0.7 }}>
            Taking inventory of your provisions.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="pantry-page-container"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <div
          style={{
            textAlign: "center",
            background: "rgba(139, 0, 0, 0.8)",
            padding: "30px",
            borderRadius: "10px",
            border: "2px solid #ff4444",
            color: "white",
          }}
        >
          <h2 style={{ fontFamily: "Cinzel" }}>The Pantry is Locked</h2>
          <p style={{ fontWeight: "bold" }}>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn px-cut"
            style={{ marginTop: "20px" }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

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
            <div className="form-row">
              <div className="input-group">
                <label htmlFor="itemName">Item Name</label>
                <input
                  type="text"
                  id="itemName"
                  placeholder="e.g. Eggs"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="itemQty">Qty</label>
                <input
                  type="number"
                  id="itemQty"
                  placeholder="12"
                  value={itemQty}
                  onChange={(e) => setItemQty(e.target.value)}
                />
              </div>
            </div>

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

          <div className="pet" aria-hidden="true">
            <div className="chef-cat">
              <img className="frame f1" src={chefCat1} alt="Chef Cat 1" />
              <img className="frame f2" src={chefCat2} alt="Chef Cat 2" />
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
              items.map((item) => (
                <div key={item._id} className="slot px-cut">
                  <div className="icon-wrap px-cut" aria-hidden="true">
                    <img
                      src={iconMap[item.category] || proteinIcon}
                      alt={item.category}
                      className="category-icon"
                    />
                  </div>
                  <div>
                    <Link to={`/detail/${item._id}`} className="item-link">
                      <p className="name">{item.name}</p>
                    </Link>
                    <p className="qty">Qty: {item.quantity}</p>
                  </div>
                  <button
                    className="del px-cut"
                    onClick={() => onDelete(item._id)}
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
