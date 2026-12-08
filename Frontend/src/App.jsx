<<<<<<< HEAD
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import "./App.css";
import DModal from "./components_d/dModal";
import Test from "./components_d/testContent";
import RestaurantSelection from "./components_d/restaurant/restaurantSelectionModal";
import ImageSlider from "./components_d/imageSlider";
import AppRoutes from "./components_d/routing/appRoutes";
import ParkSelector from "./components_d/parkDropdown";
=======
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import useLang from './components_d/routing/useLang';
import useUiText from './components_d/routing/useUiText';
import './App.css';
import DModal from './components_d/dModal';
import Test from './components_d/testContent';
import RestaurantSelection from './components_d/restaurant/restaurantSelectionModal'
import ImageSlider from './components_d/imageSlider';
import AppRoutes from './components_d/routing/appRoutes';
import ParkSelector from './components_d/parkDropdown';
import SenderComponent from './components_d/routing/secondCond';
>>>>>>> c34d93ace8bbf85c4bbbbd6f6da54de47816458a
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

<<<<<<< HEAD
  const openModal = (modalName) => {
    setActiveModal(modalName);
  };
=======
    const lang = useLang();
    const t = useUiText('app');
    console.log('7. Current Lang:', lang, 'and UiText:', t('reservationTitle'));

    useEffect(() => {
        document.documentElement.lang = lang;
    }, [lang]);

    // App stays mounted when the page changes, so the modal would stay open on top
    // of the new page. This closes it every time the URL path changes
    // (a click on a restaurant, but also the browser's back button).
    useEffect(() => {
        console.log('5. useEffect triggered on pathname change:', pathname);
        setActiveModal(null);
    }, [pathname]);
    
    const openModal = (modalName) => {
        console.log('Event: openModal called with:', modalName);
        setActiveModal(modalName);
    };
>>>>>>> c34d93ace8bbf85c4bbbbd6f6da54de47816458a

  const closeModal = () => {
    setActiveModal(null);
  };

<<<<<<< HEAD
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
=======
    const modalContent = {
        test: {
            title: t('aboutTitle'),
            content: <Test />
        },

        restaurants: {
            title: t('restaurantsTitle'),
            content: <RestaurantSelection />
        },

        menu: {
            title: t('menuTitle'),
            content: <p>{t('menuSoon')}</p>
        },

        reservation: {
            title: t('reservationTitle'),
            content: <p>{t('reservationSoon')}</p>
        }
    };
>>>>>>> c34d93ace8bbf85c4bbbbd6f6da54de47816458a

      <AppRoutes onOpenModal={openModal} />

      <section>
        <ImageSlider images={slideData} />
        <ParkSelector />
      </section>

<<<<<<< HEAD
      <DModal
        isOpen={Boolean(currentModal)}
        title={currentModal?.title}
        onClose={closeModal}
      >
        {currentModal?.content}
      </DModal>
    </main>
  );
=======
    const slideData = [
        {
        url: 'https://www.w3schools.com/howto/img_nature_wide.jpg',
        caption: 'Caption One'
        },
        {
        url: 'https://www.w3schools.com/howto/img_snow_wide.jpg',
        caption: 'Caption Two'
        },
        {
        url: 'https://www.w3schools.com/howto/img_mountains_wide.jpg',
        caption: 'Caption Three'
        }
    ];

    const currentModal = modalContent[activeModal];

    console.log('6. Rendering App JSX. currentModal:', currentModal);

    return (
        <main>
            <header className="header">
                <h1>Port of Troy</h1>

                <button onClick={() => openModal('test')}>
                    {t('aboutButton')}
                </button>

                
                <button onClick={() => openModal('restaurants')}>
                    {t('restaurantsButton')}
                </button>
            </header>

            <section>
                <p>Hi. Welkom op de default page van Port of Troy.</p>

                <ImageSlider images={slideData} />

                <ParkSelector />
            </section>

            <SenderComponent />

            <AppRoutes onOpenModal={openModal} />

            <DModal
                isOpen={Boolean(currentModal)}
                title={currentModal?.title}
                onClose={closeModal}
            >
                {currentModal?.content}
            </DModal>
        </main>
    );
>>>>>>> c34d93ace8bbf85c4bbbbd6f6da54de47816458a
}

export default App;
