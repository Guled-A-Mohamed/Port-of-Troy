import { useState, useEffect, useRef } from 'react';
import { Link, useMatch } from 'react-router';
import parkData from './parkData';
import useLang from '../routing/useLang';
import toSlug from '../routing/toSlug';
import './parkDropdown.css';

export default function ParkSelector({ label }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const lang = useLang();

    // Which park is open? Read it from the URL: /nl/park/duin-en-tij
    const match = useMatch('/:lang/park/:slug');
    const selectedSlug = match?.params.slug.toLowerCase();

    // Close the menu on a click outside it, and on the Escape key
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div className="park-dropdown" ref={dropdownRef}>
            {/* A plain button, exactly like the About and Restaurants buttons.
                aria-expanded tells screen readers whether the menu is open. */}
            <button
                type="button"
                aria-expanded={isOpen}
                aria-controls="park-menu"
                onClick={() => setIsOpen((prev) => !prev)}
            >
                {label}
            </button>

            <div id="park-menu" className={`park-dropdown-menu${isOpen ? ' show' : ''}`}>
                <ul className="park-list">
                    {parkData.map((park) => {
                        const slug = toSlug(park.naam);
                        const isSelected = slug === selectedSlug;

                        return (
                            <li key={park.id}>
                                {/* A real link: keyboard accessible, and "open in new tab" works */}
                                <Link
                                    to={`/${lang}/park/${slug}`}
                                    className={`park-item${isSelected ? ' active' : ''}`}
                                    aria-current={isSelected ? 'page' : undefined}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {park.naam}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}