import './bannerLoja.css'
import { Link } from 'react-router'
import { useCarrinho } from '../../context/carrinhoContext'
import LogoLoja from '../../assets/favicons/favicon-512x512.png'
import iconeCadastro from '../../assets/imgButtons/perfil-64x64.png'
import iconePesquisa from '../../assets/imgButtons/pesquisa-64x64.png'
import iconeSacola from '../../assets/imgButtons/sacola-64x64.png'
import iconeCoracao from '../../assets/imgButtons/favoritos-64x64.png'

const botoes = [
    { icone: iconeCadastro, rotulo: 'Minha conta' },
    { icone: iconeCoracao, rotulo: 'Favoritos' },
    { icone: iconePesquisa, rotulo: 'Pesquisar' },
]

function BannerLoja() {
    const { totalItens } = useCarrinho()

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

                {/* A sacola é um link para a página /sacola, com a quantidade de itens */}
                <Link
                    to='/sacola'
                    className='iconButton botaoSacolaTopo'
                    aria-label={`Sacola, ${totalItens} ${totalItens === 1 ? 'item' : 'itens'}`}
                    title='Sacola'
                >
                    <img src={iconeSacola} alt="" />
                    {totalItens > 0 && <span className='contadorSacola'>{totalItens}</span>}
                </Link>
            </div>
        </div>
    )
}

export default BannerLoja
