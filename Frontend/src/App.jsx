import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/signup";
import Password from "./components/Password";
import Profiel from "./components/profiel";
import Huizen from "./huizen_component";

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [user, setUser] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setActiveModal(null);
  }, [pathname]);

  // Eén keer bij het laden: wie is er ingelogd?
  useEffect(() => {
    async function checkLogin() {
      try {
        const res = await fetch("/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        // backend niet bereikbaar: niet ingelogd
      }
    }
    checkLogin();
  }, []);

  const openModal = (modalName) => {
    console.log("Event: openModal called with:", modalName);
    setActiveModal(modalName);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  // Na succesvol inloggen: gebruiker opslaan en de modal sluiten
  const handleLogin = (u) => {
    setUser(u);
    closeModal();
  };

  // Uitloggen gebeurt nu vanuit het dropdownmenu in de navbar
  const handleLogout = async () => {
    try {
      await fetch("/auth/logout", { method: "POST" });
    } catch (err) {
      // ook als de server niet reageert, lokaal uitloggen
    }
    setUser(null);
  };

  const modalContent = {
    login: {
      title: "Login",
      content: (
        <Login
          onOpenSignup={() => openModal("signup")}
          onOpenForgotPassword={() => openModal("forgotPassword")}
          onLogin={handleLogin}
        />
      ),
    },
    signup: {
      title: "Sign Up",
      content: <Signup onOpenLogin={() => openModal("login")} />,
    },
    forgotPassword: {
      title: "Reset Password",
      content: <Password onOpenLogin={() => openModal("login")} />,
    },
  };

  const currentModal = modalContent[activeModal];

  let pagina = <Home />;
  if (pathname.endsWith("/profiel") && user) {
    pagina = <Profiel />;
  } else if (pathname.endsWith("/boeken")) {
    pagina = <Huizen />;
  }

  return (
    <main>
      <header className="header">
        <Navbar onOpenModal={openModal} user={user} onLogout={handleLogout} />
      </header>

      {pagina}

      {currentModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "1rem",
              borderRadius: 8,
              minWidth: 300,
            }}
          >
            <button onClick={closeModal} style={{ float: "right" }}>
              X
            </button>
            <h2>{currentModal.title}</h2>
            {currentModal.content}
          </div>
        </div>
      )}
    </main>
  );
}

export default App;