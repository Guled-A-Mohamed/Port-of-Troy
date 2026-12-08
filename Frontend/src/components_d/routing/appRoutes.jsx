import { Link, Navigate, Outlet, Route, Routes, useParams } from 'react-router';
import RestaurantPage from '../restaurant/restaurantPage';
import ParkSpecificPage from '../park/parkSpecificPage';
import useLang, { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from './useLang';
import { Link, Navigate, Outlet, Route, Routes, useParams } from "react-router";
import RestaurantPage from "../restaurant/restaurantPage";
import Home from "../../components/Home";
import useLang, { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from "./useLang";

function NotFound() {
    const lang = useLang();
    const t = useUiText('routes');
    const tCommon = useUiText('common');

    return (
        
        <section className="container py-3">
            <h2>{t('pageNotFound')}</h2>
            <Link to={`/${lang}`}>{tCommon('backHome')}</Link>
        </section>
    );
}

function LanguageLayout() {
  const { lang } = useParams();

  if (!SUPPORTED_LANGUAGES.includes(lang.toLowerCase())) return <NotFound />;

  return <Outlet />;
}

function AppRoutes({ onOpenModal }) {
    return (
        <Routes>
            {/* "/" -> "/nl". replace keeps "/" out of the history, so back doesn't loop */}
            <Route path="/" element={<Navigate to={`/${DEFAULT_LANGUAGE}`} replace />} />

            {/* /nl, /nl/restaurant/brasserie-de-gouden-kiel, ... */}
            <Route path="/:lang" element={<LanguageLayout />}>
                <Route
                    index
                    element={<section><p>Welkom op de default page van Port of Troy.</p></section>}
                />
                <Route
                    path="restaurant/:slug"
                    element={<RestaurantPage onOpenModal={onOpenModal} />}
                />
                <Route
                    path="park/:slug"
                    element={<ParkSpecificPage />}
                />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;
