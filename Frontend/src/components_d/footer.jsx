import './footer.css';

function footer({ onOpenModal }) {
    return(
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                <h2>Port of Troy</h2>
                <p>Check-in: 15:00 &bull; Check-out: 10:00</p>
                </div>

                <div className="footer-links">
                    <button type="button" id="fButton" onClick={() => onOpenModal("Contact")}>
                        Contact
                    </button>
                    <button type="button" id="fButton" onClick={() => onOpenModal("ToS")}>
                        Terms of Service
                    </button>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 Port of Troy</p>
            </div>
        </footer>
    );
};

export default footer