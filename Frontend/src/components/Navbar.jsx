import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import "./Style.css";
import "./Dropdown.css";
import ptImg from "./PTImg.png";
import ParkSelector from "../components_d/park/parkDropdown";
import useLang from "../components_d/routing/useLang";
import useUiText from "../components_d/routing/useUiText";

export default function Navbar({ onOpenModal, user, onLogout })
{
  const navigate = useNavigate();
  const currentLang = useLang();
  const t = useUiText("app");
  const [menuOpen, setMenuOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(ptImg || "/PTImg.png");
  const menuRef = useRef(null);

  useEffect(() =>
  {
    const klikBuiten = (e) =>
    {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", klikBuiten);
    return () => document.removeEventListener("mousedown", klikBuiten);
  }, []);

  const gaNaarProfiel = () =>
  {
    setMenuOpen(false);
    navigate(`/${currentLang}/profiel`);
  };

  const uitloggen = async () =>
  {
    setMenuOpen(false);
    await onLogout();
    navigate(`/${currentLang}/home`);
  };

  return (
    <nav className="my-navbar" aria-label="Main">
      <div
        className="navbar-brand"
        style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}
      >
        <span style={{ color: "white" }} className="park-name">
          Port of Troy
        </span>
        <img
          src={imgSrc}
          alt="Port of Troy logo"
          className="logo-img"
          onError={() =>
          {
            if (imgSrc !== "/PTImg.png") {
              setImgSrc("/PTImg.png");
            }
          }}
          style={{
            display: "inline-block",
            height: "32px",
            width: "auto",
            objectFit: "contain",
          }}
        />
      </div>

      <ul className="my-grid">
        <li>
          <button onClick={() => navigate(`/${currentLang}/home`)} className="my-button">
            {t("homeButton")}
          </button>
        </li>
        <li>
          <button onClick={() => navigate(`/${currentLang}/boeken`)} className="my-button">
            {t("bookButton")}
          </button>
        </li>
        <li>
          <ParkSelector label={t("parksButton")} />
        </li>
        <li>
          <button onClick={() => onOpenModal("restaurants")} className="my-button">
            {t("restaurantsButton")}
          </button>
        </li>
        <li>
          <button onClick={() => onOpenModal("Contact")} className="my-button">
            {t("contactButton")}
          </button>
        </li>

        {user ? (
          <li className="account-menu" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="my-button"
              aria-expanded={menuOpen}
            >
              {user.voornaam} ▾
            </button>

            {menuOpen && (
              <ul className="account-dropdown">
                <li>
                  <button onClick={gaNaarProfiel} className="dropdown-item">
                    {t("profileButton")}
                  </button>
                </li>
                <li>
                  <button onClick={uitloggen} className="dropdown-item">
                    {t("logoutButton")}
                  </button>
                </li>
              </ul>
            )}
          </li>
        ) : (
          <li>
            <button onClick={() => onOpenModal("login")} className="my-button">
              {t("loginButton")}
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}