import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/detail.css";

// IMPORT THE DATA (Make sure this path is correct!)
import { RECIPES } from "../data/recipes";

const Detail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    // 1. Theme: Set Book Mode
    document.body.classList.add("book-mode");

    // 2. Logic: Find the recipe by ID from the URL
    const foundRecipe = RECIPES.find((r) => r.id === parseInt(id));

    // Fallback: If ID is invalid, show the first one
    setRecipe(foundRecipe || RECIPES[0]);

    return () => {
      document.body.classList.remove("book-mode");
    };
  }, [id]);

  if (!recipe) return <div className="book-frame">Loading...</div>;

  return (
    <main className="book-frame">
      <article className="page">
        {/* HEADER */}
        <header className="recipe-head">
          <div>
            <h1 className="recipe-title">{recipe.title}</h1>
            <p className="recipe-tags">
              Tags:{" "}
              {recipe.tags &&
                recipe.tags.map((t, i) => (
                  <span key={i}>
                    {i > 0 && " • "}
                    {t}
                  </span>
                ))}
            </p>
          </div>

          <div className="thumb">
            <img src={recipe.img} alt={recipe.title} />
          </div>
        </header>

        <div className="rule"></div>

        {/* INGREDIENTS */}
        <section className="section">
          <h2>Ingredients</h2>
          <p className="hint">(Green = In Stock • Red = Missing)</p>

          <ul className="ing-list">
            {recipe.ingredients &&
              recipe.ingredients.map((ing, index) => (
                <li
                  key={index}
                  className={`ing-item ${ing.status === "have" ? "have" : "missing"}`}
                >
                  {ing.status === "have" ? "✓" : "✕"} {ing.text}
                  {ing.status === "missing" && (
                    <span className="mini"> (Missing — add to list?)</span>
                  )}
                </li>
              ))}
          </ul>

          <div className="actions">
            <Link className="ink-btn" to="/inventory">
              Add missing to Pantry
            </Link>
            <Link className="ink-btn ghost" to="/library">
              Back to Index
            </Link>
          </div>
        </section>

        <div className="rule faint"></div>

        {/* INSTRUCTIONS */}
        <section className="section">
          <h2>Instructions</h2>

          <ol className="steps">
            {recipe.steps &&
              recipe.steps.map((step, index) => <li key={index}>{step}</li>)}
          </ol>

          <p className="note">
            <b>Guild Note:</b> {recipe.note}
          </p>
        </section>
      </article>
    </main>
  );
};

export default Detail;
