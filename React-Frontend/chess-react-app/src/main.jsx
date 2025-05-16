// import "../node_modules/bootstrap/scss/_dropdown.scss";
import './bootstrap-custom.scss';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App/App.jsx'
import { AppProvider } from './Pieces/provider.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
         <App />
    </AppProvider>
  
  </StrictMode>,
)
