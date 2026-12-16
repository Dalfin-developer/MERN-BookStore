import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter> 
   <GoogleOAuthProvider clientId='699850701508-v9in65k6mngfjf8guq8nj836vcv8f9uh.apps.googleusercontent.com'>
   <App />
   </GoogleOAuthProvider>
   </BrowserRouter>
  </StrictMode>,
)
