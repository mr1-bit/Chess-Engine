// import "../node_modules/bootstrap/scss/_dropdown.scss";
import './bootstrap-custom.scss';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App/App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>

    <App />
  </StrictMode>,
)
