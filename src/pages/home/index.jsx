import './index.css'
import Banner1 from '../../componentes/banner1/banner1'
import BannerLoja from '../../componentes/bannerLoja/bannerLoja'
import Navbar from '../../componentes/navbar/navbar'
import Vitrine from '../../componentes/vitrine/vitrine'

function Home() {
  return (
    <div className='home'>
      <header>
        <Banner1 />
        <BannerLoja />
        <Navbar />
      </header>

      <main className='mostruario'>
        <Vitrine />
      </main>
    </div>
  )
}

export default Home
