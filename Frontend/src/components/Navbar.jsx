<<<<<<< HEAD
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import "./Style.css";
import "./Dropdown.css";
=======
import { useNavigate } from "react-router";
import "./Style.css";
import ParkSelector from "../components_d/park/parkDropdown";
import useLang from "../components_d/routing/useLang";
import useUiText from "../components_d/routing/useUiText";
>>>>>>> dd8aa77e224efcba8b12c37811d1cafc57ffbfce

export default function Navbar({ onOpenModal, user, onLogout }) {
  const navigate = useNavigate();
<<<<<<< HEAD
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const pathSegments = location.pathname.split("/");
  const currentLang = pathSegments[1] || "nl";
=======
  // useLang reads the language from the URL and falls back to the default
  const currentLang = useLang();
  // Same namespace as in app_backup.jsx, so the existing ui.json keys keep working
  const t = useUiText("app");
>>>>>>> dd8aa77e224efcba8b12c37811d1cafc57ffbfce

  // Sluit het menu als je ergens anders op de pagina klikt
  useEffect(() => {
    const klikBuiten = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", klikBuiten);
    return () => document.removeEventListener("mousedown", klikBuiten);
  }, []);

  const gaNaarProfiel = () => {
    setMenuOpen(false);
    navigate(`/${currentLang}/profiel`);
  };

  const uitloggen = async () => {
    setMenuOpen(false);
    await onLogout();
    navigate(`/${currentLang}/home`);
  };

  return (
    // aria-label lets screen readers tell this navigation apart from others (WCAG)
    <nav className="my-navbar" aria-label="Main">
      <div className="navbar-brand">
<<<<<<< HEAD
        <span className="logo-box">Logo</span>
        <span className="park-name">Park name</span>
=======
        <span style={{ color: "white" }} className="park-name">
          Port of Troy
        </span>
        <img src="/PTImg.png" alt="Port of Troy logo" className="logo-img" />
>>>>>>> dd8aa77e224efcba8b12c37811d1cafc57ffbfce
      </div>

      <ul className="my-grid">
        <li>
          <button onClick={() => navigate(`/${currentLang}/home`)} className="my-button">
            Home
          </button>
        </li>
        <li>
          <button onClick={() => navigate(`/${currentLang}/boeken`)} className="my-button">
            Boeken
          </button>
        </li>
        <li>
          <ParkSelector label={t("parksButton")} />
        </li>
        <li>
          {/* Was openModal(...): the prop is called onOpenModal */}
          <button onClick={() => onOpenModal("restaurants")} className="my-button">
            {t("restaurantsButton")}
          </button>
        </li>
        <li>
          <button onClick={() => onOpenModal("test")} className="my-button">
            {t("aboutButton")}
          </button>
        </li>
<<<<<<< HEAD

        {user ? (
          <li className="account-menu" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="my-button"
            >
              {user.voornaam} ▾
            </button>

            {menuOpen && (
              <ul className="account-dropdown">
                <li>
                  <button onClick={gaNaarProfiel} className="dropdown-item">
                    Profiel
                  </button>
                </li>
                <li>
                  <button onClick={uitloggen} className="dropdown-item">
                    Uitloggen
                  </button>
                </li>
              </ul>
            )}
          </li>
        ) : (
          <li>
            <button onClick={() => onOpenModal("login")} className="my-button">
              Login
=======
        {user && (
          <li>
            <button onClick={() => navigate(`/${currentLang}/profiel`)} className="my-button">
              Profiel
>>>>>>> dd8aa77e224efcba8b12c37811d1cafc57ffbfce
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}