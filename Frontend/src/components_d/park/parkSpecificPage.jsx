import { Link, useParams } from 'react-router';
import parkData from './parkData';
import RestaurantBlock from '../restaurant/restaurantBlock'; // generic: a titled block
import ContentText from '../contentText';
import ImageSlider from '../imageSlider';
import useLang from '../routing/useLang';
import useUiText from '../routing/useUiText';
import useContentText from '../routing/useContentText';
import toSlug from '../routing/toSlug';  
import Accommodations from '../accomodaties/accomodaties';

// Placeholder photos. Defined outside the component, so the array is created once
// and not on every render. Later this can come from the park data.
const placeholderSlides = [
    { url: 'https://www.w3schools.com/howto/img_nature_wide.jpg', caption: 'Caption One' },
    { url: 'https://www.w3schools.com/howto/img_snow_wide.jpg', caption: 'Caption Two' },
    { url: 'https://www.w3schools.com/howto/img_mountains_wide.jpg', caption: 'Caption Three' },
];

function ParkSpecificPage() {
    const { slug } = useParams();
    const lang = useLang();
    const normalizedSlug = slug.toLowerCase(); // the URL is not case sensitive for us

    // All hooks must run BEFORE the early return below
    const { status, text } = useContentText('park', normalizedSlug);
    const t = useUiText('parkPage');
    const tCommon = useUiText('common');

    const park = parkData.find((item) => toSlug(item.naam) === normalizedSlug);

    if (!park) {
        return (
            <section className="container py-3">
                <h2>{t('notFound')}</h2>
                <Link to={`/${lang}`}>{tCommon('backHome')}</Link>
            </section>
        );
    }

    const { naam, locatie } = park;

    return (
        <article className="park-page container py-3">
            <h2>{naam}</h2>
            <p>{locatie.straat} {locatie.huisnummer}, {locatie.plaats}</p>

            {/* col-12: full width on mobile, col-lg-6: two blocks side by side from 992px.
                The last block is col-12 only, so it always sits full width below the other two.
                On mobile the order is: text, slider, extra block. */}
            <div className="row g-3">
                <div className="col-12 col-lg-6">
                    <RestaurantBlock title={t('about')}>
                        <ContentText
                            status={status}
                            value={text?.text}
                            loadingText={tCommon('loading')}
                            missingText={tCommon('missing')}
                        />
                    </RestaurantBlock>
                </div>

                <div className="col-12 col-lg-6">
                    <RestaurantBlock title={t('photos')}>
                        <ImageSlider images={placeholderSlides} />
                    </RestaurantBlock>
                </div>

                <div className="col-12">
                    <RestaurantBlock title={t('accommodations')}>
                        <Accommodations plaats={locatie.plaats} />
                    </RestaurantBlock>
                </div>
            </div>
        </article>
    );
}

export default ParkSpecificPage;