import './bannerLoja.css'
import LogoLoja from '../../assets/favicons/favicon-512x512.png'
import iconeCadastro from '../../assets/imgButtons/perfil-64x64.png'
import iconePesquisa from '../../assets/imgButtons/pesquisa-64x64.png'
import iconeSacola from '../../assets/imgButtons/sacola-64x64.png'
import iconeCoracao from '../../assets/imgButtons/favoritos-64x64.png'

const botoes = [
    { icone: iconeCadastro, rotulo: 'Minha conta' },
    { icone: iconeCoracao, rotulo: 'Favoritos' },
    { icone: iconeSacola, rotulo: 'Sacola' },
    { icone: iconePesquisa, rotulo: 'Pesquisar' },
]

function BannerLoja() {
    return (
        <div className="bannerLoja">
            <img className='logo' src={LogoLoja} alt="Logo Amê Grasse" />

            <div className='bannerOficial'>
                <h1>Amê Grasse</h1>
                <p className='subtitulo'>Perfumerie de Niche</p>
            </div>

            <div className='buttonArea'>
                {botoes.map(({ icone, rotulo }) => (
                    <button key={rotulo} type='button' className='iconButton' aria-label={rotulo} title={rotulo}>
                        <img src={icone} alt="" />
                    </button>
                ))}
            </div>
        </div>
    )
}

export default BannerLoja
