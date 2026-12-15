import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { getRoutes, SITE } from './seo.js'
export const render = (path) => renderToString(<App path={path} />)
