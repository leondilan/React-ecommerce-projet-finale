import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import Root from './pages/Root.jsx';
import Produit from './pages/Produit.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />}>
          <Route index element={<App />} />
          <Route path="produit/:id" element={<Produit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
