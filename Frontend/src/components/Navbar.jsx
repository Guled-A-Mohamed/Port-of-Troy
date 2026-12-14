import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router";
import "./Style.css";
import "./Dropdown.css";

export default function Navbar({ onOpenModal, user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const pathSegments = location.pathname.split("/");
  const currentLang = pathSegments[1] || "nl";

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
    <nav className="my-navbar">
      <div className="navbar-brand">
        <span className="logo-box">Logo</span>
        <span className="park-name">Park name</span>
      </div>

      <ul className="my-grid">
        <li>
          <button
            onClick={() => navigate(`/${currentLang}/home`)}
            className="my-button"
          >
            Home
          </button>
        </li>
        <li>
          <button
            onClick={() => navigate(`/${currentLang}/boeken`)}
            className="my-button"
          >
            Boeken
          </button>
        </li>
        <li>
          <button onClick={() => onOpenModal("test")} className="my-button">
            Our parks
          </button>
        </li>
        <li>
          <button
            onClick={() => onOpenModal("restaurants")}
            className="my-button"
          >
            Restaurant
          </button>
        </li>
        <li>
          <button onClick={() => onOpenModal("test")} className="my-button">
            Contact
          </button>
        </li>
        <li>
          <button onClick={() => onOpenModal("test")} className="my-button">
            More
          </button>
        </li>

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
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}