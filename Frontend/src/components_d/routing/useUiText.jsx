import useLanText from './useLanText';

/**
 * Returns a t(key, values) function for one namespace of the Ui file.
 * Usage: const t = useUiText('restaurantPage');   t('photos');   t('withinKm', { km: 10 });
 *
 * - useLanText loads LanJsons/<LANG>/Ui/ui.json for the current language
 *   (with a fallback to Dutch when that whole file is missing).
 * - The namespace picks one object out of that file, e.g. "restaurantPage".
 * - {placeholders} in the text are replaced by the values you pass, because the word
 *   order differs per language, so building sentences with + would not work.
 * - A missing key or a file that is still loading gives '' (empty), never "undefined".
 */
function useUiText(namespace) {
    const { data } = useLanText('UI', 'ui');
    const labels = data?.[namespace]; // undefined while loading or when the namespace is missing

    return (key, values = {}) =>
        Object.entries(values).reduce(
            (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
            labels?.[key] ?? ''
        );
}

export default useUiText;