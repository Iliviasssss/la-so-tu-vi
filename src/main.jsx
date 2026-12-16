import { createRoot } from 'react-dom/client'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import './styles.css'
import App from './App.jsx'
import { VipProvider } from './components/Vip.jsx'

createRoot(document.getElementById('root')).render(<VipProvider><App /></VipProvider>)
