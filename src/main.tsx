import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './auth/auth-provider'
import { ToasterProvider } from './provider/toast-provider.tsx'

// const PUBLISHABLE_KEY =import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// if(!PUBLISHABLE_KEY) {
//   throw new Error("Missing Publishable Key")
// }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
      <ToasterProvider />
    </AuthProvider>
  </StrictMode>,
) 
