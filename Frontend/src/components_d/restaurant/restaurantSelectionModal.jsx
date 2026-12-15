import { useState } from 'react';
import RestaurantResult from './restaurantSelectionResult';
import restaurantData from './restaurantData';
import useUiText from '../routing/useUiText';
import './restaurant.css';

// Static data, so these are calculated once at module level, not on every render.
// Set removes duplicates, [...] turns it back into an array.
const parks = [...new Set(restaurantData.map((restaurant) => restaurant.locatie.park))];

// No filters = show everything. Infinity is "no distance limit".
const defaultFilters = { park: '', radius: Infinity };

// "3,2 km" -> 3.2 and "0 km (op het park)" -> 0
// parseFloat stops reading at the first character that isn't part of the number,
// so " km (op het park)" is ignored. JS needs a dot as decimal separator, hence replace().
const getDistanceKm = (text) => parseFloat(text.replace(',', '.'));

function RestaurantSelection({ onSelect }) {
    const t = useUiText('restaurantSelection');
    // Only the APPLIED filters are state. The text a user is still typing stays in the form itself.
    const [filters, setFilters] = useState(defaultFilters);

    const handleSubmit = (event) => {
        event.preventDefault(); // stop the browser from reloading the page

        // FormData reads every field with a name="" straight from the form
        const formData = new FormData(event.currentTarget);
        const radius = formData.get('radius');

        setFilters({
            park: formData.get('park').trim().toLowerCase(),
            radius: radius === '' ? Infinity : Number(radius),
        });
    };

    // The browser clears the fields by itself on reset, we only reset the state.
    const handleReset = () => setFilters(defaultFilters);

    // Derived data: calculated from state on every render, so no extra state or useEffect needed.
    const results = restaurantData.filter(({ locatie }) =>
        locatie.park.toLowerCase().includes(filters.park) &&
        getDistanceKm(locatie.park_afstand) <= filters.radius
    );

    return (
        <section className="restaurant-selection">
            <h2>{t('restaurantsTitle')}</h2>

            <form className="search-options" onSubmit={handleSubmit} onReset={handleReset}>
                <div className="search-field">
                    <label htmlFor="parkSelector">{t('parkLabel')}</label>
                    {/* datalist = native autocomplete suggestions, the user can still type freely */}
                    <input
                        type="search"
                        id="parkSelector"
                        name="park"
                        list="park-options"
                        autoComplete="off"
                        placeholder={t('parkPlaceholder')}
                    />
                    <datalist id="park-options">
                        {parks.map((park) => (
                            <option key={park} value={park} />
                        ))}
                    </datalist>
                </div>

                <div className="search-field">
                    <label htmlFor="searchRadius">{t('distanceLabel')}</label>
                    <select id="searchRadius" name="radius" defaultValue="">
                        <option value="">{t('anyDistance')}</option>
                        <option value="0">{t('onPark')}</option>
                        <option value="10">{t('withinKm', { km: 10 })}</option>
                        <option value="25">{t('withinKm', { km: 25 })}</option>
                    </select>
                </div>

                <div className="search-actions">
                    <button type="submit" className="btn-primary">{t('search')}</button>
                    <button type="reset" className="btn-secondary">{t('reset')}</button>
                </div>
            </form>

            {/* aria-live: screen readers announce the new count after every search */}
            <p className="restaurant-count" aria-live="polite">
                {t(results.length === 1 ? 'foundOne' : 'found', { count: results.length })}
            </p>

            <div className="restaurant-results">
                {results.map((restaurant) => (
                    <RestaurantResult key={restaurant.id} restaurant={restaurant} onSelect={onSelect} distanceLabel={t('distanceToPark')} />
                ))}
            </div>
        </section>
    );
}

export default RestaurantSelection;