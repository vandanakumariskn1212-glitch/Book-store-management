import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './dark-theme.css'
import './theme-overrides.css'
import {GoogleOAuthProvider} from '@react-oauth/google'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId='743032744337-7o28ll1udf42u6uclkk0g8rf1pqtpkob.apps.googleusercontent.com'> 
    <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)
