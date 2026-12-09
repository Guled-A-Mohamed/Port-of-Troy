import React, { useState, useRef, useEffect } from 'react';

const languages = [
  { code: 'nl', label: 'Nederlands' },
  { code: 'fy', label: 'Frysk' },
  { code: 'en', label: 'English' },
];

const translations = {
  nl: {
    remember: 'Taal onthouden',
    info: 'Slaat je taalkeuze op in de browser voor je volgende bezoek',
    greeting: 'Welkom!',
  },
  fy: {
    remember: 'Taal ûnthâlde',
    info: 'Befêstiget dyn taalkar yn de browser foar dyn folgjende besite',
    greeting: 'Wolkom!',
  },
  en: {
    remember: 'Remember language',
    info: 'Saves your language choice in your browser for your next visit',
    greeting: 'Welcome!',
  },
};

const styles = {
  page: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    maxWidth: '420px',
    margin: '40px auto',
    padding: '24px',
    backgroundColor: '#121212',
    color: '#ffffff',
    borderRadius: '12px',
    textAlign: 'center',
  },
  dropdownWrapper: {
    position: 'relative',
    display: 'inline-block',
    marginBottom: '24px',
  },
  triggerButton: {
    padding: '10px 16px',
    fontSize: '15px',
    fontWeight: '500',
    color: '#ffffff',
    backgroundColor: '#252627',
    border: '1px solid #3a3b3d',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  menu: {
    position: 'absolute',
    top: 'calc(100% + 8px)',
    left: '50%',
    transform: 'translateX(-50%)',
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
  listItem: (isSelected) => ({
    padding: '12px 16px',
    fontSize: '16px',
    color: '#f1f3f4',
    backgroundColor: isSelected ? '#333537' : 'transparent',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease',
  }),
  title: {
    fontSize: '28px',
    margin: 0,
  },
};

export default function LanguageSelector() {
  const [rememberLang, setRememberLang] = useState(() => {
    return localStorage.getItem('rememberLanguage') !== 'false';
  });

  const [selectedLang, setSelectedLang] = useState(() => {
    const shouldRemember = localStorage.getItem('rememberLanguage') !== 'false';
    if (shouldRemember) {
      const saved = localStorage.getItem('appLanguage');
      if (translations[saved]) return saved;
    }
    return 'nl';
  });

  const [isOpen, setIsOpen] = useState(true);
  const [hoveredCode, setHoveredCode] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleRemember = () => {
    const nextValue = !rememberLang;
    setRememberLang(nextValue);
    localStorage.setItem('rememberLanguage', String(nextValue));

    if (nextValue) {
      localStorage.setItem('appLanguage', selectedLang);
    } else {
      localStorage.removeItem('appLanguage');
    }
  };

  const handleSelectLanguage = (code) => {
    setSelectedLang(code);
    if (rememberLang) {
      localStorage.setItem('appLanguage', code);
    }
    setIsOpen(false);
  };

  const currentLangObj = languages.find((l) => l.code === selectedLang) || languages[0];
  const currentTranslation = translations[selectedLang] || translations.nl;

  return (
    <div style={styles.page}>
      <div style={styles.dropdownWrapper} ref={dropdownRef}>
        <button
          type="button"
          style={styles.triggerButton}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span>{currentLangObj.label}</span>
          <span style={{ fontSize: '11px' }}>{isOpen ? '▲' : '▼'}</span>
        </button>

        {isOpen && (
          <div style={styles.menu}>
            <div style={styles.toggleHeader}>
              <div style={styles.toggleLeft}>
                <div
                  role="switch"
                  aria-checked={rememberLang}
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
                  <li
                    key={lang.code}
                    style={styles.listItem(isActive)}
                    onMouseEnter={() => setHoveredCode(lang.code)}
                    onMouseLeave={() => setHoveredCode(null)}
                    onClick={() => handleSelectLanguage(lang.code)}
                  >
                    {lang.label}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <h1 style={styles.title}>{currentTranslation.greeting}</h1>
    </div>
  );
}