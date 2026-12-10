import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Home from './pages/home/index'
import Vitrine from './componentes/vitrine/vitrine'
import Sacola from './pages/sacola/index'
import CarrinhoProvider from './context/CarrinhoProvider'

const API = 'https://6b185ed9024dcaf4a4c150d4.mockapi.io/api/p1'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CarrinhoProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />}>
            {/* a vitrine busca os dados através da KEY */}
            <Route index element={<Vitrine key='nicho' id='nicho' titulo='Perfumes Nicho' url={`${API}/perfumes`} />} />
            <Route path='exclusivos' element={<Vitrine key='exclusivos' id='exclusivos' titulo='Perfumes Exclusivos' url={`${API}/perfumeExclusivo`} />} />
            <Route path='sacola' element={<Sacola />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CarrinhoProvider>
  </StrictMode>,
)
