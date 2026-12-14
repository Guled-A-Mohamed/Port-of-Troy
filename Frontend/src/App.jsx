import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "./App.css";
import useLang from "./components_d/routing/useLang";
import useUiText from "./components_d/routing/useUiText";
import AppRoutes from "./components_d/routing/appRoutes";
import DModal from "./components_d/dModal";
import Footer from "./components_d/footer";
import Test from "./components_d/testContent";
import RestaurantSelection from "./components_d/restaurant/restaurantSelectionModal";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/signup";
import Password from "./components/Password";
import Profiel from "./components/profiel"
import Huizen from "./huizen_component"

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const { pathname } = useLocation();

  const lang = useLang();
  const t = useUiText("app");

  // Keep <html lang="..."> in sync with the URL (screen readers use it, WCAG 3.1.1)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // App stays mounted between pages, so close any open modal on navigation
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
        // Backend not reachable: treat as logged out
      } finally {
        // Whatever happened, we now know the login state
        setAuthChecked(true);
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

  const modalContent = {
    // Modals from app_backup.jsx
    test: { title: t("aboutTitle"), content: <Test /> },
    restaurants: { title: t("restaurantsTitle"), content: <RestaurantSelection /> },
    menu: { title: t("menuTitle"), content: <p>{t("menuSoon")}</p> },
    reservation: { title: t("reservationTitle"), content: <p>{t("reservationSoon")}</p> },

    // Modals from the current App.jsx
    login: {
      title: "Login",
      content: (
        <Login
          onOpenSignup={() => openModal("signup")}
          onOpenForgotPassword={() => openModal("forgotPassword")}
          onLogin={(u) => setUser(u)}
          onLogout={() => setUser(null)}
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

  return (
    <main>
      <header className="header">
        <Navbar onOpenModal={openModal} user={user} onLogout={handleLogout} />
      </header>

      <UtilityBar start={<span>Port of Troy</span>} end={<LanguageSelector />} />

      <AppRoutes onOpenModal={openModal} user={user} authChecked={authChecked} />

      <DModal
        isOpen={Boolean(currentModal)}
        title={currentModal?.title}
        onClose={closeModal}
      >
        {currentModal?.content}
      </DModal>

      <Footer />
    </main>
  );
}

export default App;