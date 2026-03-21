import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/createRecipe.css";

const CreateRecipe = ({ inventoryItems = [] }) => {
  const navigate = useNavigate();

  const [currentIng, setCurrentIng] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    cuisine: "korean",
    difficulty: "easy",
    time: 30,
    desc: "",
    ingredients: [],
    img: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddIngredientClick = (e) => {
    // Prevent the button from submitting the whole form
    e.preventDefault();
    addIngredient();
  };

  const addIngredient = () => {
    const trimmed = currentIng.trim();
    if (trimmed && !formData.ingredients.includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        ingredients: [...prev.ingredients, trimmed],
      }));
      setCurrentIng("");
    }
  };

  const removeIngredient = (index) => {
    const updated = formData.ingredients.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, ingredients: updated }));
  };

  // Ensure Enter key only adds an ingredient, not submit the form
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addIngredient();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Quick validation
    if (!formData.title.trim()) {
      alert("A scroll must have a title before it can be sealed.");
      return;
    }

    try {
      const response = await fetch("/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Only navigate if it actually saved to the database
        navigate("/library");
      } else {
        const errorData = await response.json();
        alert(`The archives rejected your scroll: ${errorData.error}`);
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("The connection to the vault was lost.");
    }
  };

  return (
    <div className="scroll-container">
      <main className="scroll-paper">
        <h2 className="recipe-title">✦ Pen a New Recipe ✦</h2>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="field">
            <label>Recipe Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Dragon-Fire Ramen"
              required
            />
          </div>

          {/* Row for metadata */}
          <div style={{ display: "flex", gap: "20px" }}>
            <div className="field" style={{ flex: 1 }}>
              <label>Cuisine</label>
              <select
                name="cuisine"
                value={formData.cuisine}
                onChange={handleChange}
              >
                <option value="korean">Korean</option>
                <option value="italian">Italian</option>
                <option value="mexican">Mexican</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="field" style={{ flex: 1 }}>
              <label>Difficulty</label>
              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="chef">Chef Level</option>
              </select>
            </div>
            <div className="field" style={{ width: "100px" }}>
              <label>Time (m)</label>
              <input
                type="number"
                name="time"
                value={formData.time}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* DYNAMIC INGREDIENTS SECTION */}
          <div className="field">
            <label>Required Ingredients</label>
            <div style={{ display: "flex", gap: "10px" }}>
              <input
                value={currentIng}
                onChange={(e) => setCurrentIng(e.target.value)}
                placeholder="Enter an ingredient..."
                onKeyDown={handleKeyDown}
              />
              <button
                type="button" // Critical: explicitly set type="button"
                onClick={handleAddIngredientClick}
                className="ink-btn small"
              >
                Add
              </button>
            </div>

            {/* Tag Container */}
            <div className="tag-container" style={{ marginTop: "10px" }}>
              {formData.ingredients.map((ing, index) => {
                const inPantry = inventoryItems.some(
                  (item) => item.name.toLowerCase() === ing.toLowerCase(),
                );

                return (
                  <span
                    key={index}
                    className={`tag-highlight ${inPantry ? "owned" : "missing"}`}
                    style={{
                      background: inPantry ? "#2e7d32" : "#c62828", // Green if owned, Red if missing
                      border: "none",
                    }}
                  >
                    {ing}
                    <button
                      type="button" // Critical: explicitly set type="button"
                      className="remove-ing-btn"
                      onClick={() => removeIngredient(index)}
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
          </div>

          <div className="field" style={{ marginTop: "10px" }}>
            <label>The Story & Steps</label>
            <textarea
              name="desc"
              rows="6"
              value={formData.desc}
              onChange={handleChange}
              placeholder="Record the steps and the lore of this dish..."
            />
          </div>

          <div
            className="actions"
            style={{ marginTop: "20px", display: "flex", gap: "15px" }}
          >
            {/* The ONLY submit button in the form */}
            <button type="submit" className="ink-btn">
              Seal the Scroll
            </button>
            <Link to="/library" className="ink-btn" style={{ opacity: 0.6 }}>
              Discard
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateRecipe;
