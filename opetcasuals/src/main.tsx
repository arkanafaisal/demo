import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AdminApp } from './admin/AdminApp.tsx'
import './i18n/config'

const checkIsAdmin = () => window.location.hash.startsWith('#/admin')

function Root() {
  const [isAdmin, setIsAdmin] = useState(checkIsAdmin)

  useEffect(() => {
    const onHashChange = () => setIsAdmin(checkIsAdmin())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return isAdmin ? <AdminApp /> : <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
