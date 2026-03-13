import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './i18n' // import i18n initialization
import { VoiceAssistantProvider } from './contexts/VoiceAssistantContext'
import { AuthProvider } from './contexts/AuthContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <VoiceAssistantProvider>
        <App />
      </VoiceAssistantProvider>
    </AuthProvider>
  </StrictMode>,
)
