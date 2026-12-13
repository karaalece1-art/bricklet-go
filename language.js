// Only the two shared store entry points load this script. Use the actual
// language links so both the local tree and the flat Pages URLs work.
(() => {
  const current = new URL(location.href);
  const links = new Map();
  for (const link of document.querySelectorAll('.languages a[hreflang]')) {
    links.set(link.hreflang.toLowerCase(), link.href);
  }

  function match(tag) {
    const code = tag.toLowerCase().replaceAll('_', '-');
    if (links.has(code)) return code;
    const [language, ...parts] = code.split('-');
    if (language === 'zh') return 'zh-hant';
    if (language === 'pt' && parts.includes('br')) return 'pt-br';
    if (language === 'in') return 'id';
    return language;
  }

  const preferences = [
    current.searchParams.get('lang'),
    current.searchParams.get('hl'),
    ...(navigator.languages || []),
    navigator.language,
  ];
  for (const tag of preferences) {
    if (!tag) continue;
    const language = match(tag);
    if (!links.has(language)) continue;
    if (language === 'en') return;
    const target = new URL(links.get(language));
    target.hash = current.hash;
    location.replace(target.href);
    return;
  }
})();
