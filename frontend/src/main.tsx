import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
// Import Bootstrap Bundle JS (needed for Modals, Dropdowns, etc.)
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// Import Bootstrap Icons CSS
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import { UserProvider } from './middleware/Authentication';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
        <UserProvider>
          <App />
        </UserProvider>
      </BrowserRouter>
  </StrictMode>,
)
