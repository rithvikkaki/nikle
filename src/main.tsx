import '@fontsource-variable/anek-latin/standard.css'
import './styles/base.css'
import './styles/shop.css'
import './styles/bag.css'
import './styles/checkout.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { ShopProvider } from './state/ShopContext'
import { ToastProvider } from './state/ToastContext'
import { TripProvider } from './state/TripContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ShopProvider>
        <TripProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </TripProvider>
      </ShopProvider>
    </BrowserRouter>
  </StrictMode>,
)
