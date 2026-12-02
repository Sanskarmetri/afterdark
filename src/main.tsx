import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ProfileProvider } from './context/ProfileContext'
import { TimeOfDayProvider } from './context/TimeOfDayContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <TimeOfDayProvider>
        <ProfileProvider>
          <App />
        </ProfileProvider>
      </TimeOfDayProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
