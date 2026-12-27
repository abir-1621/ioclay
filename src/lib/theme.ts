export const THEME_STORAGE_KEY = 'ioclay-theme';

/** Inline script for <head>: applies the stored theme before first paint (no flash). Light is the default. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){}})();`;
