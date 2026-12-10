import './vitrine.css'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useCarrinho } from '../../context/carrinhoContext'
import { formatarPreco } from '../../utils/preco'

// Componente reutilizável: cada página passa a URL da API e o título da seção
function Vitrine({ url, titulo, id }) {
    const [perfumes, setPerfumes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const [adicionado, setAdicionado] = useState(null)
    const { adicionar } = useCarrinho()
    const navigate = useNavigate()

    // Monta o item da sacola. A chave junta coleção + id, porque cada API começa os ids em 1
    const paraSacola = (perfumeId, detail) => ({
        chave: `${id}-${perfumeId}`,
        nome: detail.name,
        casa: detail.house,
        imagem: detail.image,
        preco: detail.price?.value ?? null, // null = preço a consultar
        volume: detail.price?.size_ml ?? null,
    })

    const adicionarNaSacola = (perfumeId, detail) => {
        adicionar(paraSacola(perfumeId, detail))
        setAdicionado(perfumeId)
        setTimeout(() => setAdicionado((atual) => (atual === perfumeId ? null : atual)), 1500)
    }

    const comprar = (perfumeId, detail) => {
        adicionar(paraSacola(perfumeId, detail))
        navigate('/sacola')
    }

    useEffect(() => {
        const controller = new AbortController()

        const getData = async () => {
            setLoading(true)
            setError(false)
            try {
                const res = await axios.get(url, { signal: controller.signal })
                const lista = Array.isArray(res.data) ? res.data : []
                setPerfumes(lista.filter((item) => item?.detail?.name))
                setLoading(false)
            } catch (err) {
                if (axios.isCancel(err)) return
                console.error('Erro ao carregar perfumes:', err)
                setError(true)
                setLoading(false)
            }
        }

        getData()
        return () => controller.abort()
    }, [url])

    return (
        <section id={id} className='vitrine'>
            <h2 className='vitrineTitulo'>{titulo}</h2>

            {loading && <p className='vitrineStatus'>Carregando perfumes...</p>}
            {error && <p className='vitrineStatus'>Erro ao carregar perfumes.</p>}

            {!loading && !error && (
                <ul className='vitrineGrid'>
                    {perfumes.map(({ id: perfumeId, lede, detail }) => {
                        return (
                        <li key={perfumeId} className='card'>
                            <div className='cardImagem'>
                                {detail.image ? (
                                    <img src={detail.image} alt={`Frasco do perfume ${detail.name}`} />
                                ) : (
                                    <span aria-hidden='true'>{detail.name.charAt(0)}</span>
                                )}
                            </div>

                            <div className='cardCorpo'>
                                <p className='cardCasa'>{detail.house}</p>
                                <h3 className='cardNome'>{detail.name}</h3>
                                {detail.concentration && (
                                    <p className='cardConcentracao'>{detail.concentration}</p>
                                )}
                                {detail.family && <p className='cardFamilia'>{detail.family}</p>}
                                <p className='cardDescricao'>{lede}</p>
                                {detail.price && (
                                    <p className='cardPreco'>
                                        {formatarPreco(detail.price) ?? (
                                            <span className='cardSemPreco'>Preço sob consulta</span>
                                        )}
                                        {detail.price.size_ml && (
                                            <span className='cardVolume'> · {detail.price.size_ml} ml</span>
                                        )}
                                    </p>
                                )}

                                <div className='cardAcoes'>
                                    <button
                                        type='button'
                                        className='botaoSacola'
                                        onClick={() => adicionarNaSacola(perfumeId, detail)}
                                    >
                                        {adicionado === perfumeId ? 'Adicionado ✓' : 'Adicionar à sacola'}
                                    </button>
                                    <button
                                        type='button'
                                        className='botaoComprar'
                                        onClick={() => comprar(perfumeId, detail)}
                                    >
                                        Comprar
                                    </button>
                                </div>
                            </div>
                        </li>
                        )
                    })}
                </ul>
            )}
        </section>
    )
}

export default Vitrine

