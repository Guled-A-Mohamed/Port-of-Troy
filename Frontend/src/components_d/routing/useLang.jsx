import { useMatch } from 'react-router';

// Add a language here and every route accepts it automatically
export const SUPPORTED_LANGUAGES = ['nl', 'en', 'fy'];
export const DEFAULT_LANGUAGE = 'nl';

// Shared localStorage keys, so the selector and the router read the same values
export const LANGUAGE_STORAGE_KEY = 'appLanguage';
export const REMEMBER_STORAGE_KEY = 'rememberLanguage';

// Returns the remembered language, or null when remembering is off or nothing valid is saved
export const getSavedLanguage = () => {
    try {
        if (localStorage.getItem(REMEMBER_STORAGE_KEY) === 'false') return null;
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        return SUPPORTED_LANGUAGES.includes(saved) ? saved : null;
    } catch {
        // localStorage can be blocked by the browser: act as if nothing is saved
        return null;
    }
};


function useLang() {
    const match = useMatch('/:lang/*');
    const lang = match?.params.lang?.toLowerCase();

    return SUPPORTED_LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

export default useLang;
