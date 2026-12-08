import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "./App.css";
import DModal from "./components_d/dModal";
import Test from "./components_d/testContent";
import RestaurantSelection from "./components_d/restaurant/restaurantSelectionModal";
import ImageSlider from "./components_d/imageSlider";
import AppRoutes from "./components_d/routing/appRoutes";
import ParkSelector from "./components_d/parkDropdown";
import Navbar from "./components/Navbar";
import Login from "./components/login";
import Signup from "./components/signup";
import Password from "./components/Password";

function App() {
  const [activeModal, setActiveModal] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setActiveModal(null);
  }, [pathname]);

  const openModal = (modalName) => {
    setActiveModal(modalName);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const modalContent = {
    about: {
      title: "About",
      content: <Test />,
    },
    restaurants: {
      title: "Restaurant Selection",
      content: <RestaurantSelection />,
    },
    menu: {
      title: "Menu & Ordering",
      content: <p>Menu and ordering will follow.</p>,
    },
    reservation: {
      title: "Reservation",
      content: <p>Reservations will follow.</p>,
    },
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

  const slideData = [
    {
      url: "https://www.w3schools.com/howto/img_nature_wide.jpg",
      caption: "Caption One",
    },
    {
      url: "https://www.w3schools.com/howto/img_snow_wide.jpg",
      caption: "Caption Two",
    },
    {
      url: "https://www.w3schools.com/howto/img_mountains_wide.jpg",
      caption: "Caption Three",
    },
  ];

  const currentModal = modalContent[activeModal];

  return (
    <main>
      <header className="header">
        <Navbar onOpenModal={openModal} />
      </header>

      <AppRoutes onOpenModal={openModal} />

      <section>
        <ImageSlider images={slideData} />
        <ParkSelector />
      </section>

      <DModal
        isOpen={Boolean(currentModal)}
        title={currentModal?.title}
        onClose={closeModal}
      >
        {currentModal?.content}
      </DModal>
    </main>
  );
}

export default App;
