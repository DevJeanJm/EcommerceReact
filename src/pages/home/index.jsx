import './index.css'
import { Outlet } from 'react-router'
import Banner1 from '../../componentes/banner1/banner1'
import BannerLoja from '../../componentes/bannerLoja/bannerLoja'
import Navbar from '../../componentes/navbar/navbar'

// Layout comum a todas as páginas: o conteúdo de cada rota aparece no <Outlet />
function Home() {
  return (
    <div className='home'>
      <header>
        <Banner1 />
        <BannerLoja />
        <Navbar />
      </header>

      <main className='mostruario'>
        <Outlet />
      </main>
    </div>
  )
}

export default Home
