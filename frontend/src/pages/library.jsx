import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/library.css";

const MOCK_RECIPES = [
  {
    id: 1,
    title: "Bibimbap",
    cuisine: "korean",
    difficulty: "medium",
    time: 30,
    desc: "A warm bowl of rice crowned with seasoned vegetables, protein, and gochujang. Mix at the table for peak magic.",
    // Updated path to use public folder
    img: "/images/bibimbap.png",
  },
  {
    id: 2,
    title: "Pasta Carbonara",
    cuisine: "italian",
    difficulty: "medium",
    time: 20,
    desc: "Silky egg-and-cheese sauce with crisp pork and pepper—no cream needed. Serve immediately.",
    img: "/images/carbonara.png",
  },
  {
    id: 3,
    title: "Tofu Stew",
    cuisine: "korean",
    difficulty: "easy",
    time: 30,
    desc: "Spicy, comforting stew with silky tofu and a deep broth. Best served bubbling hot.",
    img: "/images/tofu_stew.png",
  },
];

const Library = () => {
  // 1. Apply the 'book' class to the body tag so the background image shows up
  useEffect(() => {
    document.body.classList.add("book");
    return () => {
      document.body.classList.remove("book");
    };
  }, []);

  // State for filters
  const [filters, setFilters] = useState({
    cuisine: "all",
    difficulty: "all",
    time: "all",
  });

  // State for currently selected recipe
  const [selectedRecipe, setSelectedRecipe] = useState(MOCK_RECIPES[0]);

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({ ...prev, [id]: value }));
  };

  // Filter logic
  const filteredRecipes = MOCK_RECIPES.filter((recipe) => {
    const cOk = filters.cuisine === "all" || recipe.cuisine === filters.cuisine;
    const dOk =
      filters.difficulty === "all" || recipe.difficulty === filters.difficulty;
    const tOk = filters.time === "all" || recipe.time <= parseInt(filters.time);
    return cOk && dOk && tOk;
  });

  return (
    <main className="book-frame">
      <section className="spread">
        {/* LEFT PAGE: filters + list */}
        <aside className="page left">
          <div className="page-title-row">
            <h2>Index</h2>
            <span className="page-tag">✦ Filters</span>
          </div>

          <div className="filters">
            <div className="field">
              <label htmlFor="cuisine">Cuisine</label>
              <select
                id="cuisine"
                value={filters.cuisine}
                onChange={handleFilterChange}
              >
                <option value="all">All</option>
                <option value="korean">Korean</option>
                <option value="italian">Italian</option>
                <option value="mexican">Mexican</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="difficulty">Difficulty</label>
              <select
                id="difficulty"
                value={filters.difficulty}
                onChange={handleFilterChange}
              >
                <option value="all">All</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="chef">Chef Level</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="time">Time</label>
              <select
                id="time"
                value={filters.time}
                onChange={handleFilterChange}
              >
                <option value="all">All</option>
                <option value="15">≤ 15 min</option>
                <option value="30">≤ 30 min</option>
                <option value="60">≤ 60 min</option>
              </select>
            </div>
          </div>

          <div className="divider"></div>

          <ul className="recipe-list" aria-label="Recipe list">
            {filteredRecipes.map((recipe) => (
              <li
                key={recipe.id}
                className={`recipe-row ${selectedRecipe.id === recipe.id ? "active" : ""}`}
                tabIndex="0"
                onClick={() => setSelectedRecipe(recipe)}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") &&
                  setSelectedRecipe(recipe)
                }
              >
                <div className="row-main">
                  <span className="row-title">{recipe.title}</span>
                  <span className="row-meta">
                    {recipe.cuisine} • {recipe.difficulty} • {recipe.time}m
                  </span>
                </div>
                <span className="row-arrow">›</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* RIGHT PAGE: preview */}
        <section className="page right" aria-label="Recipe preview">
          <div className="page-title-row">
            <h2>Page Preview</h2>
            <span className="page-tag">✦</span>
          </div>

          {selectedRecipe ? (
            <div className="preview-card">
              <div className="preview-img-wrap">
                <img src={selectedRecipe.img} alt={selectedRecipe.title} />
              </div>

              <div className="preview-body">
                <h3>{selectedRecipe.title}</h3>
                <p className="preview-meta">
                  {selectedRecipe.cuisine} • {selectedRecipe.difficulty} •{" "}
                  {selectedRecipe.time}m
                </p>
                <p className="preview-desc">{selectedRecipe.desc}</p>

                <div className="preview-actions">
                  <Link to={`/detail/${selectedRecipe.id}`} className="ink-btn">
                    Open Full Recipe
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <p>Select a recipe to view details.</p>
          )}

          <div className="note">
            <b>Guild Note:</b> Persistence is active. Selection stays until
            reload.
          </div>
        </section>
      </section>
    </main>
  );
};

export default Library;
