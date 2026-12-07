import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/home/index'
import Banner1 from './componentes/banner1/banner1'
import BannerLoja from './componentes/bannerLoja/bannerLoja'
import Navbar from './componentes/navbar/navbar'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BannerLoja />
    <Banner1 />
    <Navbar />
    <Home />
  </StrictMode>,
)
