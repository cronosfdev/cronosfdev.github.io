// Rutas ES (canónicas) <-> EN (/en/...)
export const SLUG_EN = {
  'desarrollador-web': 'web-developer',
  'desarrollo-apps-moviles': 'mobile-app-development',
  'desarrollo-a-medida': 'custom-development',
  'soluciones-a-medida': 'custom-solutions',
  proyectos: 'projects',
  bio: 'bio',
}
export const localize = (path, lang) => {
  if (lang !== 'en' || !path.startsWith('/')) return path
  const [pp, hash = ''] = path.split('#')
  const segs = pp.split('/').filter(Boolean).map((s) => SLUG_EN[s] || s)
  return '/en/' + segs.join('/') + (segs.length ? '/' : '') + (hash ? '#' + hash : '')
}
