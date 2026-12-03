(() => {
  const storageKey = 'doc-syl.locale';
  const currentLocale = document.documentElement.lang;
  const url = new URL(window.location.href);

  // Docusaurus adds this query parameter only to language-menu links.
  if (url.searchParams.get('setLocale') === '1') {
    try {
      localStorage.setItem(storageKey, currentLocale);
    } catch {
      // Keep the URL marker so this visit still works if storage is blocked.
      return;
    }
    url.searchParams.delete('setLocale');
    history.replaceState(history.state, '', url);
    return;
  }

  // A URL in the English tree already selects a locale explicitly.
  if (currentLocale !== 'pt-BR') return;

  let savedLocale;
  try {
    savedLocale = localStorage.getItem(storageKey);
  } catch {
    // Browser language detection still works without storage.
  }
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browserLocale = languages
    .map((language) => language?.toLowerCase().split('-')[0])
    .find((language) => language === 'pt' || language === 'en');
  if (savedLocale !== 'en' && (savedLocale === 'pt-BR' || browserLocale !== 'en')) return;

  const englishPage = document.querySelector('link[rel="alternate"][hreflang="en"]');
  if (englishPage) {
    // Keep the current origin so negotiation also works in a local preview.
    const englishPath = new URL(englishPage.href).pathname;
    // Preserve the requested URL when GitHub Pages serves its 404 document.
    if (englishPath !== url.pathname && !englishPath.endsWith('/404.html')) {
      window.location.replace(`${englishPath}${url.search}${url.hash}`);
    }
  }
})();
