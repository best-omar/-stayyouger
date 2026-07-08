import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'

import './i18n'
import './styles/globals.css'
import App from './App'

// HashRouter is used deliberately: it makes the SPA fully compatible with
// GitHub Pages' static hosting (no server-side rewrite rules needed for
// deep links like /#/products/oro-stem-serum to work after a hard refresh).
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </HelmetProvider>
  </React.StrictMode>
)
