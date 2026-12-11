import React, { useState, useRef, useEffect, useId } from 'react';
import { useLocation, useNavigate } from 'react-router';
import useLang, {
  SUPPORTED_LANGUAGES,
  LANGUAGE_STORAGE_KEY,
  REMEMBER_STORAGE_KEY,
} from './Frontend/src/components_d/routing/useLang';

const LANGUAGE_LABELS = {
  nl: 'Nederlands',
  fy: 'Frysk',
  en: 'English',
};

// Built from the router's list, so a new language only needs adding in useLang.jsx
const languages = SUPPORTED_LANGUAGES.map((code) => ({
  code,
  label: LANGUAGE_LABELS[code] ?? code,
}));

const translations = {
  nl: {
    remember: 'Taal onthouden',
    info: 'Slaat je taalkeuze op in de browser voor je volgende bezoek',
  },
  fy: {
    remember: 'Taal ûnthâlde',
    info: 'Befêstiget dyn taalkar yn de browser foar dyn folgjende besite',
  },
  en: {
    remember: 'Remember language',
    info: 'Saves your language choice in your browser for your next visit',
  },
};

const styles = {
  // Wrapper is anchor for the absolutely positioned menu
  dropdownWrapper: {
    position: 'relative',
    display: 'inline-block',
  },
  triggerButton: {
    padding: '6px 10px',
    fontSize: '14px',
    fontFamily: 'inherit',
    color: 'var(--white, #ffffff)',
    backgroundColor: 'transparent',
    border: '1px solid transparent',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  menu: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    // Anchor to the right edge so the menu never leaves the viewport
    right: 0,
    width: '260px',
    backgroundColor: '#1e1f20',
    borderRadius: '8px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
    border: '1px solid #2e2f31',
    overflow: 'hidden',
    zIndex: 100,
    textAlign: 'left',
  },
  toggleHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderBottom: '1px solid #343537',
    fontSize: '14px',
    color: '#e3e3e3',
  },
  toggleLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  switchTrack: (isOn) => ({
    width: '36px',
    height: '20px',
    borderRadius: '999px',
    backgroundColor: isOn ? '#8ab4f8' : '#757575',
    position: 'relative',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
    flexShrink: 0,
  }),
  switchThumb: (isOn) => ({
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    backgroundColor: isOn ? '#1e1f20' : '#ffffff',
    position: 'absolute',
    top: '3px',
    left: isOn ? '19px' : '3px',
    transition: 'left 0.2s ease',
  }),
  infoIcon: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    border: '1.5px solid #9aa0a6',
    color: '#9aa0a6',
    fontSize: '11px',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'help',
    userSelect: 'none',
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: '6px 0',
    maxHeight: '340px',
    overflowY: 'auto',
  },
  // Real <button> so keyboard and screen reader users can pick a language
  optionButton: (isSelected) => ({
    display: 'block',
    width: '100%',
    padding: '12px 16px',
    fontSize: '16px',
    fontFamily: 'inherit',
    textAlign: 'left',
    color: '#f1f3f4',
    backgroundColor: isSelected ? '#333537' : 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease',
  }),
};

export default function LanguageSelector() {
  const [rememberLang, setRememberLang] = useState(() => {
    return localStorage.getItem(REMEMBER_STORAGE_KEY) !== 'false';
  });

  // The URL is the single source of truth for the current language
  const selectedLang = useLang();
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  // Closed by default: the bar should only show the current language
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredCode, setHoveredCode] = useState(null);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    // Escape closes the menu and returns focus to the trigger (WCAG 2.1.1)
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleToggleRemember = () => {
    const nextValue = !rememberLang;
    setRememberLang(nextValue);
    localStorage.setItem(REMEMBER_STORAGE_KEY, String(nextValue));

    if (nextValue) {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, selectedLang);
    } else {
      localStorage.removeItem(LANGUAGE_STORAGE_KEY);
    }
  };

  const handleSelectLanguage = (code) => {
    // Swap only the first URL segment: /nl/boeken -> /fy/boeken
    const segments = pathname.split('/');
    segments[1] = code;
    navigate(`${segments.join('/')}${search}${hash}`);

    if (rememberLang) {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    }
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const currentLangObj = languages.find((l) => l.code === selectedLang) || languages[0];
  const currentTranslation = translations[selectedLang] || translations.nl;

  return (
    <div style={styles.dropdownWrapper} ref={dropdownRef}>
      <button
        type="button"
        ref={triggerRef}
        style={styles.triggerButton}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span lang={currentLangObj.code}>{currentLangObj.label}</span>
        <span aria-hidden="true" style={{ fontSize: '11px' }}>{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div id={menuId} style={styles.menu}>
          <div style={styles.toggleHeader}>
            <div style={styles.toggleLeft}>
              <div
                role="switch"
                aria-checked={rememberLang}
                aria-label={currentTranslation.remember}
                tabIndex={0}
                style={styles.switchTrack(rememberLang)}
                onClick={handleToggleRemember}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleToggleRemember();
                }}
              >
                <div style={styles.switchThumb(rememberLang)} />
              </div>
              <span>{currentTranslation.remember}</span>
            </div>

            <span style={styles.infoIcon} title={currentTranslation.info}>
              i
            </span>
          </div>

          <ul style={styles.list}>
            {languages.map((lang) => {
              const isActive = lang.code === selectedLang || lang.code === hoveredCode;
              return (
                <li key={lang.code}>
                  <button
                    type="button"
                    lang={lang.code}
                    aria-current={lang.code === selectedLang ? 'true' : undefined}
                    style={styles.optionButton(isActive)}
                    onMouseEnter={() => setHoveredCode(lang.code)}
                    onMouseLeave={() => setHoveredCode(null)}
                    onFocus={() => setHoveredCode(lang.code)}
                    onBlur={() => setHoveredCode(null)}
                    onClick={() => handleSelectLanguage(lang.code)}
                  >
                    {lang.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}