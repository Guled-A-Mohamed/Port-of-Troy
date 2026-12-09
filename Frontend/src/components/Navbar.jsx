import { useNavigate, useLocation } from "react-router";
import "./Style.css";

export default function Navbar({ onOpenModal, user }) {
  const navigate = useNavigate();
  const location = useLocation();

  const pathSegments = location.pathname.split("/");
  const currentLang = pathSegments[1] || "nl";

  return (
    <nav className="my-navbar">
      <div className="navbar-brand">
        <span className="park-name">Port of Troy</span>
        <img src="/PTImg.png" alt="Port of Troy logo" className="logo-img" />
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
        {user && (
          <li>
            <button
              onClick={() => navigate(`/${currentLang}/profiel`)}
              className="my-button"
            >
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