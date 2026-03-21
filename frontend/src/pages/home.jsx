import React, { useEffect } from "react"; // <--- Import useEffect
import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  // This logic runs every time the Home page mounts (loads)
  useEffect(() => {
    document.body.classList.add("tavern-mode");
    return () => {
      document.body.classList.remove("tavern-mode");
    };
  }, []);

  return (
    <main className="main">
      <section className="hero">
        <h1>Where would you like to go?</h1>
        <p className="tagline">The tavern is open.</p>
      </section>

      <section className="grid-wrap">
        <div className="grid-container">
          <Link
            to="/library"
            className="card-link"
            aria-label="Go to Recipe Library"
          >
            <div className="card">
              <div className="card-icon" aria-hidden="true">
                📖
              </div>
              <div className="card-text">
                <h2>Recipe Library</h2>
                <p>View your saved personal recipes.</p>
              </div>
              <div className="card-rivet" aria-hidden="true"></div>
            </div>
          </Link>

          <Link
            to="/inventory"
            className="card-link"
            aria-label="Go to My Inventory"
          >
            <div className="card">
              <div className="card-icon" aria-hidden="true">
                🥫
              </div>
              <div className="card-text">
                <h2>My Inventory</h2>
                <p>Manage your pantry and fridge.</p>
              </div>
              <div className="card-rivet" aria-hidden="true"></div>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
