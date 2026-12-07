import './bannerLoja.css'
import LogoLoja from '../../assets/favicons/favicon-512x512.png'
import LogoLoja2 from '../../assets/favicons/favicon-32x32.png'
import iconeCadastro from '../../assets/imgButtons/perfil-64x64.png'
import iconePesquisa from '../../assets/imgButtons/pesquisa-64x64.png'
import iconeSacola from '../../assets/imgButtons/sacola-64x64.png'
import iconeCoracao from '../../assets/imgButtons/favoritos-64x64.png'

function BannerLoja(){
     return (
        <div className="bannerLoja">
                <img src={LogoLoja} alt="" />
            <div className='bannerOficial'>
                <div className='text'>
                <h1>Amê Grasse</h1>
                <sub>Perfumerie de Niche</sub>
                </div>
            </div>

            <div className='buttonArea'>
                <button className='button'>
                    <img src={iconeCadastro} alt="" />
                </button>
                <button className='button'>
                    <img src={iconeCoracao} alt="" />
                </button>
                <button className='button'>
                    <img src={iconeSacola} alt="" />
                </button>
                <button className='button'>
                    <img src={iconePesquisa} alt="" />
                </button>
            </div>

        </div>
     )   
}

export default BannerLoja