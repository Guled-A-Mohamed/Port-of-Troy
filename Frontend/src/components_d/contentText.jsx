// Shows one loaded text with its loading and missing state.
// aria-live="polite": screen readers announce the text when it arrives.
function ContentText({ status, value, loadingText, missingText }) {
    return (
        <div aria-live="polite">
            {status === 'loading' && <p className="mb-0">{loadingText}</p>}
            {status === 'missing' && <p className="mb-0">{missingText}</p>}
            {status === 'ready' && <p className="mb-0">{value}</p>}
        </div>
    );
}

export default ContentText;