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
import ParkSelector from './components_d/park/parkDropdown';
import SenderComponent from './components_d/routing/secondCond';
import Navbar from "./components/Navbar";

console.log('1. App.jsx imports loaded:', { DModal, Test, RestaurantSelection, ImageSlider, AppRoutes });

function App() {
    console.log('2. App component starting...');
    const [activeModal, setActiveModal] = useState(null);
    console.log('3. State initialized. Calling useLocation...');

    const { pathname } = useLocation();
    console.log('4. Current pathname:', pathname);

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

    const closeModal = () => {
        console.log('Event: closeModal called');
        setActiveModal(null);
    };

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

                <ParkSelector label={t('parksButton')}/>
            </header>

            <section>
                <p>Hi. Welkom op de default page van Port of Troy.</p>

                <ImageSlider images={slideData} />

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
}

export default App;
