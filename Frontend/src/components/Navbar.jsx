import { useNavigate } from "react-router";
import "./Style.css";
import ParkSelector from "../components_d/park/parkDropdown";
import useLang from "../components_d/routing/useLang";
import useUiText from "../components_d/routing/useUiText";

export default function Navbar({ onOpenModal, user }) {
  const navigate = useNavigate();
  // useLang reads the language from the URL and falls back to the default
  const currentLang = useLang();
  // Same namespace as in app_backup.jsx, so the existing ui.json keys keep working
  const t = useUiText("app");

  return (
    // aria-label lets screen readers tell this navigation apart from others (WCAG)
    <nav className="my-navbar" aria-label="Main">
      <div className="navbar-brand">
        <span style={{ color: "white" }} className="park-name">
          Port of Troy
        </span>
        <img src="/PTImg.png" alt="Port of Troy logo" className="logo-img" />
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
        {user && (
          <li>
            <button onClick={() => navigate(`/${currentLang}/profiel`)} className="my-button">
              Profiel
            </button>
          </li>
        )}
        <li>
          <button onClick={() => onOpenModal("login")} className="my-button">
            Login
          </button>
        </li>
      </ul>
    </nav>
  );
}