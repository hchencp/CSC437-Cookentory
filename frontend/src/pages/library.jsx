import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/library.css";

const Library = () => {
  // --- 1. EXISTING STATE ---
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({
    cuisine: "all",
    difficulty: "all",
    time: "all",
  });

  // --- 2. NEW LOADING & ERROR STATE ---
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- 3. THEME & INITIAL FETCH ---
  useEffect(() => {
    document.body.classList.add("book");

    const fetchRecipes = async () => {
      try {
        setError(null); // Reset error before fetching
        await new Promise((resolve) => setTimeout(resolve, 800));
        const response = await fetch("/api/recipes", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setRecipes(data);
          if (data.length > 0) setSelectedRecipe(data[0]);
        } else {
          setError("The archives are sealed. Could not retrieve scrolls.");
        }
      } catch (err) {
        console.error("Failed to fetch recipes:", err);
        setError("Failed to connect to the vault.");
      } finally {
        setIsLoading(false); // Done loading whether it worked or failed
      }
    };

    fetchRecipes();

    return () => {
      document.body.classList.remove("book");
    };
  }, []);

  // --- 4. FILTER LOGIC ---
  const handleFilterChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({ ...prev, [id]: value }));
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const cOk = filters.cuisine === "all" || recipe.cuisine === filters.cuisine;
    const dOk =
      filters.difficulty === "all" || recipe.difficulty === filters.difficulty;
    const tOk = filters.time === "all" || recipe.time <= parseInt(filters.time);
    return cOk && dOk && tOk;
  });

  // --- 5. SYNC PREVIEW WITH FILTERS ---
  useEffect(() => {
    // Don't sync while loading, otherwise it might select wrong data
    if (isLoading) return;

    if (filteredRecipes.length > 0) {
      const isStillVisible = filteredRecipes.find(
        (r) => r._id === selectedRecipe?._id || r.id === selectedRecipe?.id,
      );

      if (!isStillVisible) {
        setSelectedRecipe(filteredRecipes[0]);
      }
    } else {
      setSelectedRecipe(null);
    }
  }, [filters, recipes, isLoading]);

  // --- 6. LOADING & ERROR SCREENS (The New Visuals) ---
  if (isLoading) {
    return (
      <main
        className="book-frame"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "Cinzel", color: "var(--ink)" }}>
            Consulting the Archives...
          </h2>
          <p style={{ fontStyle: "italic", opacity: 0.7 }}>
            Please wait while we retrieve your scrolls.
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main
        className="book-frame"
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
            background: "rgba(139, 0, 0, 0.1)",
            padding: "30px",
            borderRadius: "10px",
            border: "1px solid #8b0000",
          }}
        >
          <h2 style={{ fontFamily: "Cinzel", color: "#8b0000" }}>
            A Rift in the Magic
          </h2>
          <p style={{ fontWeight: "bold" }}>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="ink-btn"
            style={{ marginTop: "20px" }}
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // --- 7. NORMAL RENDER (Only shows if NOT loading and NO error) ---
  return (
    <main className="book-frame">
      <section className="spread">
        {/* LEFT PAGE: Filters & Index */}
        <aside className="page left">
          <div className="page-title-row">
            <h2>Index</h2>
            <Link
              to="/create-recipe"
              className="ink-btn small"
              style={{ fontSize: "0.75rem" }}
            >
              + New Recipe
            </Link>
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
                <option value="other">Other</option>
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
            {filteredRecipes.length > 0 ? (
              filteredRecipes.map((recipe) => (
                <li
                  key={recipe._id || recipe.id}
                  className={`recipe-row ${selectedRecipe?._id === recipe._id ? "active" : ""}`}
                  onClick={() => setSelectedRecipe(recipe)}
                >
                  <div className="row-main">
                    <span className="row-title">{recipe.title}</span>
                    <span className="row-meta">
                      {recipe.cuisine} • {recipe.difficulty} • {recipe.time}m
                    </span>
                  </div>
                  <span className="row-arrow">›</span>
                </li>
              ))
            ) : (
              <p
                className="note"
                style={{ textAlign: "center", marginTop: "20px" }}
              >
                No recipes found in the archives.
              </p>
            )}
          </ul>
        </aside>

        {/* RIGHT PAGE: Preview */}
        <section className="page right" aria-label="Recipe preview">
          <div className="page-title-row">
            <h2>Page Preview</h2>
            <span className="page-tag">✦</span>
          </div>

          {selectedRecipe ? (
            <div className="preview-card">
              <div className="preview-img-wrap">
                <img
                  src={selectedRecipe.img || "/images/default_recipe.png"}
                  alt={selectedRecipe.title}
                  onError={(e) => {
                    const fallbackImg =
                      "https://placehold.co/600x400/3e2723/f4e6c6?text=Scroll+Sealed";
                    if (e.target.src !== fallbackImg) {
                      e.target.src = fallbackImg;
                    }
                  }}
                />
              </div>

              <div className="preview-body">
                <h3>{selectedRecipe.title}</h3>
                <p className="preview-meta">
                  {selectedRecipe.cuisine} • {selectedRecipe.difficulty} •{" "}
                  {selectedRecipe.time}m
                </p>
                <p className="preview-desc">{selectedRecipe.desc}</p>

                <div className="preview-actions">
                  <Link
                    to={`/detail/${selectedRecipe._id}`}
                    className="ink-btn"
                  >
                    Open Full Recipe
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-preview">
              <p
                style={{
                  textAlign: "center",
                  marginTop: "40px",
                  fontStyle: "italic",
                  opacity: 0.7,
                }}
              >
                Select a recipe from the Index to view details, or pen a new
                one.
              </p>
            </div>
          )}

          <div className="note">
            <b>Guild Note:</b> Records are stored in your private vault.
          </div>
        </section>
      </section>
    </main>
  );
};

export default Library;
