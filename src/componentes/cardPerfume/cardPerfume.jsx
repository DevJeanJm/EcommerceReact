import './cardPerfume.css'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useCarrinho } from '../../context/carrinho.js'
import { formatarPreco } from '../../utils/preco.js'
import FotoPerfume from '../fotoPerfume/fotoPerfume'

// Converte o perfume da API no item guardado na sacola.
// A chave junta coleção + id, porque cada API começa os ids em 1
function paraSacola(colecao, { id, detail }) {
    return {
        chave: `${colecao}-${id}`,
        nome: detail.name,
        casa: detail.house,
        imagem: detail.image,
        preco: detail.price?.value ?? null, // null = preço a consultar
        volume: detail.price?.size_ml ?? null,
    }
}

function CardPerfume({ perfume, colecao }) {
    const { lede, detail } = perfume
    const { adicionar } = useCarrinho()
    const navigate = useNavigate()
    const [adicionado, setAdicionado] = useState(false)

    // Volta o texto do botão para "Adicionar à sacola"
    useEffect(() => {
        if (!adicionado) return
        const timer = setTimeout(() => setAdicionado(false), 1500)
        return () => clearTimeout(timer)
    }, [adicionado])

    const adicionarNaSacola = () => {
        adicionar(paraSacola(colecao, perfume))
        setAdicionado(true)
    }

    const comprar = () => {
        adicionar(paraSacola(colecao, perfume))
        navigate('/sacola')
    }

    return (
        <li className='card caixa'>
            <FotoPerfume nome={detail.name} imagem={detail.image} />

            <div className='cardCorpo'>
                <p className='textoCasa'>{detail.house}</p>
                <h3 className='cardNome'>{detail.name}</h3>
                {detail.concentration && <p className='cardConcentracao'>{detail.concentration}</p>}
                {detail.family && <p className='cardFamilia'>{detail.family}</p>}
                <p className='cardDescricao'>{lede}</p>

                {detail.price && (
                    <p className='cardPreco'>
                        {formatarPreco(detail.price) ?? <span className='textoConsulta'>Preço sob consulta</span>}
                        {detail.price.size_ml && <span className='textoSuave'> · {detail.price.size_ml} ml</span>}
                    </p>
                )}

                <div className='cardAcoes'>
                    <button type='button' className='botaoSecundario' onClick={adicionarNaSacola}>
                        {adicionado ? 'Adicionado ✓' : 'Adicionar à sacola'}
                    </button>
                    <button type='button' className='botaoPrimario' onClick={comprar}>
                        Comprar
                    </button>
                </div>
            </div>
        </li>
    )
}

export default CardPerfume
