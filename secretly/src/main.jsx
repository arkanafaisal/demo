import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './css/index.css'
import { Toaster } from 'sonner'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster 
      position="top-right" 
      theme="system" 
      toastOptions={{
        classNames: {
          toast: '!rounded-2xl !px-4 !py-3.5 !shadow-2xl !font-bold !text-sm md:!text-base !border-none !transition-all !duration-300',
          error: '!bg-red-800 !text-white !border-none !shadow-lg !shadow-red-900/40 dark:!bg-red-800 dark:!text-white',
          success: '!bg-emerald-700 !text-white !border-none !shadow-lg !shadow-emerald-900/40 dark:!bg-emerald-700 dark:!text-white',
          info: '!bg-blue-700 !text-white !border-none !shadow-lg !shadow-blue-900/40 dark:!bg-blue-700 dark:!text-white',
          warning: '!bg-amber-600 !text-zinc-950 !border-none !shadow-lg !shadow-amber-600/40 dark:!bg-amber-500',
        },
      }}
    />
    <App />
  </StrictMode>,
)
