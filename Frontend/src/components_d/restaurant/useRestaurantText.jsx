import { useEffect, useState } from 'react';
import useLang, { DEFAULT_LANGUAGE } from '../routing/useLang';

// One place for the address of the PHP file, so you only change it here later.
// With the Vite proxy from before this is '/api/LanJson.php'.
const TEXT_URL = '/api/LanJson.php';

// Asks PHP for one JSON file. Returns the parsed JSON, or null when the file does not exist.
const loadText = async (lang, slug, signal) => {
    const url = `${TEXT_URL}?lang=${lang}&slug=${slug}`;
    const response = await fetch(`${TEXT_URL}?lang=${lang}&slug=${slug}`, { signal });
    
    const body = await response.clone().text();
    console.log('[loadText]', url, response.status, response.headers.get('content-type'), body.slice(0, 150));

    return response.ok ? response.json() : null;
};

function useRestaurantText(slug) {
    const lang = useLang();

    // status: 'loading' -> 'ready' or 'missing'. Three states are clearer than null/object.
    const [state, setState] = useState({ status: 'loading', text: null });

    useEffect(() => {
        const controller = new AbortController(); // cancels the request if lang or slug changes
        setState({ status: 'loading', text: null });

        // Try the current language first, then fall back to the default language
        loadText(lang, slug, controller.signal)
            .then((data) => data ?? loadText(DEFAULT_LANGUAGE, slug, controller.signal))
            .then((data) =>
                setState(data ? { status: 'ready', text: data } : { status: 'missing', text: null })
            )
            .catch((error) => {
                // An aborted request throws an AbortError: that is expected, so ignore it
                if (error.name !== 'AbortError') setState({ status: 'missing', text: null });
            });

        return () => controller.abort(); // cleanup: runs before the next effect and on unmount
    }, [lang, slug]);

    return state;
}

export default useRestaurantText;