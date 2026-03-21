import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../styles/detail.css";

const Detail = ({ inventoryItems = [] }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Match body.book-mode selector in CSS
    document.body.classList.add("book-mode");
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`/api/inventory/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (response.ok) {
          const data = await response.json();
          setItem(data);
        }
      } catch (err) {
        console.error("Archive retrieval failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
    return () => document.body.classList.remove("book-mode");
  }, [id]);

  const handleBanish = async () => {
    if (!window.confirm("Banish this scroll to the void?")) return;
    try {
      const response = await fetch(`/api/recipes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.ok) navigate("/library");
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  if (loading)
    return (
      <div className="book-frame">
        <div className="page">
          <h1>Consulting the archives...</h1>
        </div>
      </div>
    );
  if (!item)
    return (
      <div className="book-frame">
        <div className="page">
          <h1>Scroll not found.</h1>
        </div>
      </div>
    );

  return (
    <main className="book-frame">
      <article className="page">
        <header className="recipe-head">
          <div>
            <h1 className="recipe-title">{item.title || item.name}</h1>
            <p className="recipe-tags">
              {item.cuisine || item.category} •{" "}
              {item.difficulty || "Journeyman"} • {item.time || "0"} MINS
            </p>
          </div>
          <div className="thumb">
            {/* Uses a default placeholder if no image exists */}
            <img
              src={item.img || "/images/default_recipe.png"}
              alt="Dish Preview"
            />
          </div>
        </header>

        <div className="rule"></div>

        <section className="section">
          <h2>Provisions Required</h2>
          <p className="hint">The status of thy pantry is shown below:</p>
          <ul className="ing-list">
            {item.ingredients?.map((ing, index) => {
              const hasItem = inventoryItems.some(
                (inv) => inv.name.toLowerCase() === ing.toLowerCase(),
              );
              return (
                <li
                  key={index}
                  className={`ing-item ${hasItem ? "have" : "missing"}`}
                >
                  <span>{hasItem ? "✔" : "✘"}</span> {ing}
                  <span className="mini" style={{ float: "right" }}>
                    {hasItem ? "STASHED" : "REQUIRED"}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="rule faint"></div>

        <section className="section">
          <h2>Method & Lore</h2>
          <div className="steps">
            <p style={{ whiteSpace: "pre-wrap" }}>{item.desc}</p>
          </div>
        </section>

        <div className="note">
          Penned by <b>{item.authorId || "The Architect"}</b>. This scroll is
          property of the Guild.
        </div>

        <div className="actions">
          <Link to="/library" className="ink-btn ghost">
            ← Index
          </Link>
          <Link to={`/create-recipe/${id}`} className="ink-btn">
            ✎ Edit Scroll
          </Link>
          <button
            onClick={handleBanish}
            className="ink-btn"
            style={{ color: "#9a2e2e", cursor: "pointer" }}
          >
            Banish
          </button>
        </div>
      </article>
    </main>
  );
};

export default Detail;
