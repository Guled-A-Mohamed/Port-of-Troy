import { Link, Navigate, Outlet, Route, Routes, useParams } from 'react-router';
import RestaurantPage from '../restaurant/restaurantPage';
import ParkSpecificPage from '../park/parkSpecificPage';
import useLang, { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from './useLang';
import useUiText from './useUiText';
// New imports at the top (paths assume this file lives in components_d/routing)
import Home from '../../components/Home';
import Huizen from '../../huizen_component';
import Profiel from '../../components/profiel';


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

// Guard for the profile page. authChecked prevents a redirect on page refresh,
// because user is still null while /auth/me is loading.
function ProfielRoute({ user, authChecked }) {
    const lang = useLang();

    if (!authChecked) return null;                                  // still checking the login
    if (!user) return <Navigate to={`/${lang}`} replace />;         // not logged in
    return <Profiel />;
}



// Parent route of every page: checks the language once, then renders the matching child
function LanguageLayout() {
    const { lang } = useParams();

    if (!SUPPORTED_LANGUAGES.includes(lang.toLowerCase())) return <NotFound />;

    return <Outlet />; // <Outlet /> = the place where the child route is shown
}

function AppRoutes({ onOpenModal, user, authChecked }) {
    return (
        <Routes>
            <Route path="/" element={<Navigate to={`/${DEFAULT_LANGUAGE}`} replace />} />

            <Route path="/:lang" element={<LanguageLayout />}>
                <Route
                    index
                    element={<section><p>Welkom op de default page van Port of Troy.</p></section>}
                />
                {/* Pages that used to be chosen with pathname.endsWith(...) in App.jsx */}
                <Route path="home" element={<Home />} />
                <Route path="boeken" element={<Huizen />} />
                <Route
                    path="profiel"
                    element={<ProfielRoute user={user} authChecked={authChecked} />}
                />

                <Route
                    path="restaurant/:slug"
                    element={<RestaurantPage onOpenModal={onOpenModal} />}
                />
                <Route path="park/:slug" element={<ParkSpecificPage />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;