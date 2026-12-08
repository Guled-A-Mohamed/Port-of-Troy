import React from "react";
import "./Home.css";

function Home({ onOpenModal }) {
  return (
    <div
      className="home-container"
      style={{ background: "#fdf8f2", padding: "40px" }}
    >
      <section
        className="hero-section"
        style={{ textAlign: "center", marginBottom: "40px" }}
      >
        <div className="hero-content">
          <span
            style={{
              background: "#ffeaa7",
              padding: "5px 12px",
              borderRadius: "20px",
              fontWeight: "bold",
              fontSize: "14px",
            }}
          >
            🏴‍☠️ Geheime Editie: Het Mysterie van de Gouden Tijdreiziger
          </span>
          <h1 style={{ marginTop: "15px", fontSize: "2.5rem" }}>
            Welkom in de Haven van Tijd & Avontuur
          </h1>
          <p style={{ maxWidth: "600px", margin: "15px auto", color: "#555" }}>
            Wist je dat Port of Troy gebouwd is op de grond van een eeuwenoude
            piraat die zijn horloge kwijt was in de middeleeuwen? Ontdek
            verborgen attracties, proef de legendarische kapiteinslimonade en
            plan je volgende expeditie!
          </p>
          <div className="hero-buttons" style={{ marginTop: "20px" }}>
            <button
              className="btn-primary"
              onClick={() => onOpenModal && onOpenModal("restaurants")}
              style={{
                marginRight: "10px",
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              Proef de Schat (Restaurants)
            </button>
            <button
              className="btn-secondary"
              onClick={() => onOpenModal && onOpenModal("reservation")}
              style={{ padding: "10px 20px", cursor: "pointer" }}
            >
              Start Tijdreis (Boek Nu)
            </button>
          </div>
        </div>
      </section>

      <section
        className="features-section"
        style={{ display: "flex", gap: "20px", justifyContent: "center" }}
      >
        <div
          className="feature-card"
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            flex: "1",
            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
          }}
        >
          <h3>🦜 Papegaaienpost</h3>
          <p>
            Al onze parkwachters praten uitsluitend in raadsels op dinsdag. Durf
            jij de uitdaging aan om ze te ontcijferen?
          </p>
          <button
            className="card-link"
            onClick={() => onOpenModal && onOpenModal("about")}
            style={{
              marginTop: "15px",
              padding: "8px 15px",
              cursor: "pointer",
            }}
          >
            Lees het Raadsel
          </button>
        </div>

        <div
          className="feature-card"
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            flex: "1",
            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
          }}
        >
          <h3>⚓ De Scheepsbuit</h3>
          <p>
            Van krokante ananassnacks tot peperdure kapiteinsmaaltijden. Onze
            kok gebruikt alleen ingrediënten die eigenhandig zijn opgedoken.
          </p>
          <button
            className="card-link"
            onClick={() => onOpenModal && onOpenModal("restaurants")}
            style={{
              marginTop: "15px",
              padding: "8px 15px",
              cursor: "pointer",
            }}
          >
            Bekijk de Menukaart
          </button>
        </div>

        <div
          className="feature-card"
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            flex: "1",
            boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
          }}
        >
          <h3>🧭 Kompas van de Kapitein</h3>
          <p>
            Log in op je logboek om al je gemaakte keuzes en tickets veilig op
            te bergen in het ruim van je account.
          </p>
          <button
            className="card-link"
            onClick={() => onOpenModal && onOpenModal("login")}
            style={{
              marginTop: "15px",
              padding: "8px 15px",
              cursor: "pointer",
            }}
          >
            Open je Logboek
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
