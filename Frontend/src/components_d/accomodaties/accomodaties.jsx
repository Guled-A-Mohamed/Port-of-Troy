import { useEffect, useRef, useState } from 'react';
import huisData from './huisData';
import useLang from '../routing/useLang';
import useUiText from '../routing/useUiText';
import './accomodaties.css';
import { Link } from 'react-router';
import toSlug from '../routing/toSlug';

// One card: kept separate so it can be reused (e.g. on a search page later)
function AccommodationCard({ huis, priceText, path, viewText }) {
    const { naam, locatie } = huis;

    return (
        <li className="accommodation-card">
            {/* Decorative until huisData gets a photo field */}
            <img
                className="accommodation-photo"
                src={`https://picsum.photos/seed/house-${huis.id}/400/300`}
                alt=""
                width="400"
                height="300"
                loading="lazy"
            />
            <div className="accommodation-body">
                <h4 className="accommodation-name">{naam}</h4>
                <p className="accommodation-address">{locatie.straat} {locatie.huisnummer}, {locatie.plaats}</p>
                <p className="accommodation-price">{priceText}</p>

                {/* A real link styled as a button: navigation is a link, not a button */}
                <Link to={path} className="accommodation-link">
                    {viewText}<span className="visually-hidden"> {naam}</span>
                </Link>
            </div>
        </li>
    );
}
function Accommodations({ plaats }) {
    const lang = useLang();
    const t = useUiText('accommodations');
    const trackRef = useRef(null);
    const [edges, setEdges] = useState({ start: true, end: true });
    const canScroll = !(edges.start && edges.end);

    const houses = huisData.filter((huis) => huis.locatie.plaats === plaats);

    // Intl formats the price per language: "€ 189" (nl) or "€189" (en)
    const formatPrice = new Intl.NumberFormat(lang, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    }).format;

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        // Disable a button when there is nothing left to scroll to in that direction
        const updateEdges = () => setEdges({
            start: track.scrollLeft <= 0,
            end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
        });

        updateEdges();
        track.addEventListener('scroll', updateEdges);
        window.addEventListener('resize', updateEdges);

        return () => {
            track.removeEventListener('scroll', updateEdges);
            window.removeEventListener('resize', updateEdges);
        };
    }, [houses.length]);

    if (houses.length === 0) return <p className="mb-0">{t('none')}</p>;

    // direction is -1 (back) or 1 (forward); CSS decides if the scroll is smooth
    const scrollTrack = (direction) =>
        trackRef.current.scrollBy({ left: direction * trackRef.current.clientWidth * 0.8 });

    return (
        <div className="accommodation-slider">
            {/* tabIndex 0 lets keyboard users scroll with the arrow keys */}
            <ul className="accommodation-track" ref={trackRef} tabIndex={0} aria-label={t('listLabel')}>
                {houses.map((huis) => (
                    <AccommodationCard
                        key={huis.id}
                        huis={huis}
                        priceText={t('priceFrom', { price: formatPrice(huis.prijs) })}
                        // path={`/${lang}/accommodation/${toSlug(huis.naam)}`}
                        path={'#'}
                        viewText={t('view')}
                    />
                ))}
            </ul>

            {canScroll && (
                <>
                    <button type="button" className="accommodation-arrow prev" disabled={edges.start} onClick={() => scrollTrack(-1)} aria-label={t('previous')}>
                        &#10094;
                    </button>
                    <button type="button" className="accommodation-arrow next" disabled={edges.end} onClick={() => scrollTrack(1)} aria-label={t('next')}>
                        &#10095;
                    </button>
                </>
            )}
        </div>
    );
}

export default Accommodations;