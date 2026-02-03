export const domainLanguageMap = {
  'my-domain.com': 'en',
  'my-domain.com.es': 'es',
  'my-domain.com.br': 'pt-BR',
  'my-domain.jp': 'ja',
  'my-domain.de': 'de',
  'my-domain.fr': 'fr',
  'my-domain.cn': 'zh'
};

export const getLanguageFromDomain = () => {
  if (typeof window === 'undefined') return null;
  const hostname = window.location.hostname;
  return domainLanguageMap[hostname] || null;
};
