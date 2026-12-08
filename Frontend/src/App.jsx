import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/signup";
import Password from "./components/Password";

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setActiveModal(null);
  }, [pathname]);

  const openModal = (modalName) => {
    console.log("Event: openModal called with:", modalName);
    setActiveModal(modalName);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const modalContent = {
    login: {
      title: "Login",
      content: (
        <Login
          onOpenSignup={() => openModal("signup")}
          onOpenForgotPassword={() => openModal("forgotPassword")}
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
        <Navbar onOpenModal={openModal} />
      </header>

      <Home />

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
