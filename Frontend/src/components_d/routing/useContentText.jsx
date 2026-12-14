import { useEffect, useState } from 'react';
import useLang, { DEFAULT_LANGUAGE } from './useLang';

const TEXT_URL = '/api/LanJson.php';

// Asks PHP for one JSON file. Returns the parsed JSON, or null when it does not exist.
const loadText = async (type, lang, slug, signal) => {
    const url = `${TEXT_URL}?type=${type}&lang=${lang}&slug=${slug}`;
    const response = await fetch(url, { signal });
    return response.ok ? response.json() : null;
};

// type is 'restaurant' or 'park'; PHP maps it to the folder (see step 6)
function useContentText(type, slug) {
    const lang = useLang();
    const [state, setState] = useState({ status: 'loading', text: null });

    useEffect(() => {
        const controller = new AbortController(); // cancels the request if lang or slug changes
        setState({ status: 'loading', text: null });

        // Current language first, then the default language
        loadText(type, lang, slug, controller.signal)
            .then((data) => data ?? loadText(type, DEFAULT_LANGUAGE, slug, controller.signal))
            .then((data) =>
                setState(data ? { status: 'ready', text: data } : { status: 'missing', text: null })
            )
            .catch((error) => {
                // An aborted request throws an AbortError: expected, so ignore it
                if (error.name !== 'AbortError') setState({ status: 'missing', text: null });
            });

        return () => controller.abort();
    }, [type, lang, slug]);

    return state;
}

export default useContentText;