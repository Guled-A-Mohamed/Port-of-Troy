import './footer.css';
import useUiText from './routing/useUiText';

function footer({ onOpenModal }) {
    const t = useUiText("app");
    
    return(
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                <h2>Port of Troy</h2>
                <p>{t("footerHours")}</p>
                </div>

                <div className="footer-links">
                    <button type="button" id="fButton" onClick={() => onOpenModal("Contact")}>
                        {t("contactButton")}
                    </button>
                    <button type="button" id="fButton" onClick={() => onOpenModal("ToS")}>
                        {t("ToSTitle")}
                    </button>
                </div>
            </div>

            <div className="footer-bottom">
                <p>{t("footerCopyright")}</p>
            </div>
        </footer>
    );
};

export default footer