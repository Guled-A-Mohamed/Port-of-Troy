import { Link, useParams } from 'react-router';
import restaurantData from './restaurantData';
import RestaurantBlock from './restaurantBlock';
import toSlug from '../routing/toSlug';
import useLang from '../routing/useLang';
import useUiText from '../routing/useUiText';
import useRestaurantText from './useRestaurantText';
import ImageSlider from '../imageSlider';

function RestaurantText({ status, value, loadingText, missingText }) {
    return (
        <div aria-live="polite">
            {status === 'loading' && <p className="mb-0">{loadingText}</p>}
            {status === 'missing' && <p className="mb-0">{missingText}</p>}
            {status === 'ready' && <p className="mb-0">{value}</p>}
        </div>
    );
}

function RestaurantPage({ onOpenModal }) {
    const { slug } = useParams();
    const lang = useLang();
    const { status, text } = useRestaurantText(slug.toLowerCase());

    const t = useUiText('restaurantPage');
    const tCommon = useUiText('common')

    // The URL is not case sensitive for us: DeGoudenKiel and degoudenkiel find the same restaurant
    const restaurant = restaurantData.find((item) => toSlug(item.naam) === slug.toLowerCase());

    if (!restaurant) {
        return (
            <section className="container py-3">
                <h2>Restaurant not found</h2>
                <Link to={`/${lang}`}>Back to the home page</Link>
            </section>
        );
    }

    const { naam, locatie } = restaurant;

    const slideData = [
        {
        url: 'https://www.w3schools.com/howto/img_nature_wide.jpg',
        caption: 'Caption One'
        },
        {
        url: 'https://www.w3schools.com/howto/img_snow_wide.jpg',
        caption: 'Caption Two'
        },
        {
        url: 'https://www.w3schools.com/howto/img_mountains_wide.jpg',
        caption: 'Caption Three'
        }
    ];

    return (
        <article className="restaurant-page container py-3">
            <h2>{naam}</h2>

            <div className="row row-cols-1 row-cols-lg-2 g-3">
                <div className="col">
                    <RestaurantBlock title={t('photos')}>
                        <ImageSlider images={slideData} />
                    </RestaurantBlock>
                </div>

                <div className="col">
                    <RestaurantBlock title={t('about')}>
                        <RestaurantText status={status} value={text?.text_1} loadingText={tCommon('loading')} missingText={t('missing')}/>
                    </RestaurantBlock>
                </div>

                <div className="col">
                   <RestaurantBlock title={t('goodToKnow')}>
                        <RestaurantText status={status} value={text?.text_2} loadingText={tCommon('loading')} missingText={t('missing')}/>
                    </RestaurantBlock>
                </div>

                <div className="col">
                    <RestaurantBlock title={t('menuAndReservations')}>
                        {/* Stacked on mobile, side by side from the sm breakpoint (576px) */}
                        <div className="d-flex flex-column flex-sm-row gap-2">
                            <button
                                type="button"
                                className="btn btn-dark"
                                aria-haspopup="dialog"
                                onClick={() => onOpenModal('menu')}
                            >
                                {t('menuButton')}
                            </button>

                            <button
                                type="button"
                                className="btn btn-dark"
                                aria-haspopup="dialog"
                                onClick={() => onOpenModal('reservation')}
                            >
                                {t('reserveButton')}
                            </button>
                        </div>
                    </RestaurantBlock>
                </div>
            </div>

            {/* <Link to={`/${lang}`} className="d-inline-block mt-3">Back to the home page</Link> */}
        </article>
    );
}

export default RestaurantPage;