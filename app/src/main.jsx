import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import './index.css'
import App from './App.jsx'

// IMPORTANTE: Reemplaza con TU clave de Clerk
const PUBLISHABLE_KEY = 'pk_test_bmVhcmJ5LWFudGVhdGVyLTYuY2x1cmsuYWnjb3VudHMuZGV2JA'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </StrictMode>
)