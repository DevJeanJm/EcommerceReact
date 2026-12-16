import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Home from './pages/home/index'
import Vitrine from './componentes/vitrine/vitrine'
import Sacola from './pages/sacola/index'
import Cadastro from './pages/cadastro/index'
import Carrinho from './context/Carrinho.jsx'

const API = 'https://6b185ed9024dcaf4a4c150d4.mockapi.io/api/p1'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Carrinho>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />}>
            {/* Cada vitrine busca os perfumes na sua "url"; a "key" diferente faz o React
                recriar a vitrine ao trocar de coleção, em vez de reaproveitar a anterior */}
            <Route index element={<Vitrine key='nicho' colecao='nicho' titulo='Perfumes Nicho' url={`${API}/perfumes`} />} />
            <Route path='exclusivos' element={<Vitrine key='exclusivos' colecao='exclusivos' titulo='Perfumes Exclusivos' url={`${API}/perfumeExclusivo`} />} />
            <Route path='sacola' element={<Sacola />} />
            <Route path='cadastro' element={<Cadastro />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Carrinho>
  </StrictMode>,
)
