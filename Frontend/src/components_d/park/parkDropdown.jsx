import { useState, useEffect, useRef } from 'react';
import { Link, useMatch } from 'react-router';
import parkData from './park/parkData';
import useLang from './routing/useLang';
import useUiText from './routing/useUiText';
import toSlug from './routing/toSlug';           
import './parkDropdown.css'; // file name case fixed: it was ParkDropdown.css, which breaks on Linux

export default function ParkSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const lang = useLang();
    const t = useUiText('parkDropdown');

    // Which park is open? Read it from the URL: /nl/park/duin-en-tij
    const match = useMatch('/:lang/park/:slug');
    const selectedSlug = match?.params.slug.toLowerCase();
    const selectedPark = parkData.find((park) => toSlug(park.naam) === selectedSlug);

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
        <div className="park-dropdown dropdown mb-3" ref={dropdownRef}>
            <button
                className={`park-dropdown-btn btn dropdown-toggle w-100 d-flex justify-content-between align-items-center ${isOpen ? 'show' : ''}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls="park-menu"
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <span>{selectedPark ? selectedPark.naam : t('choose')}</span>
            </button>

            <div id="park-menu" className={`park-dropdown-menu dropdown-menu p-3 ${isOpen ? 'show' : ''}`}>
                {/* One column on mobile, two columns from 992px */}
                <ul className="list-unstyled mb-0 row row-cols-1 row-cols-lg-2 g-1">
                    {parkData.map((park) => {
                        const slug = toSlug(park.naam);
                        const isSelected = slug === selectedSlug;

                        return (
                            <li key={park.id} className="col">
                                {/* A real link: keyboard accessible, and "open in new tab" works */}
                                <Link
                                    to={`/${lang}/park/${slug}`}
                                    className={`park-item dropdown-item rounded ${isSelected ? 'active' : ''}`}
                                    aria-current={isSelected ? 'page' : undefined}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {getParkLabel(park.naam)}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}