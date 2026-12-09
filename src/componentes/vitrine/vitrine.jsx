import './vitrine.css'
import axios from 'axios'
import { useEffect, useState } from 'react'

const URL_PRODUTOS = 'https://6b185ed9024dcaf4a4c150d4.mockapi.io/api/p1/perfumes'

function Vitrine() {
    const [perfumes, setPerfumes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        const controller = new AbortController()

        const getData = async () => {
            try {
                const res = await axios.get(URL_PRODUTOS, { signal: controller.signal })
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
    }, [])

    return (
        <section id='nicho' className='vitrine'>
            <h2 className='vitrineTitulo'>Perfumes Nicho</h2>

            {loading && <p className='vitrineStatus'>Carregando perfumes...</p>}
            {error && <p className='vitrineStatus'>Erro ao carregar perfumes.</p>}

            {!loading && !error && (
                <ul className='vitrineGrid'>
                    {perfumes.map(({ id, lede, detail }) => (
                        <li key={id} className='card'>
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
                                <p className='cardConcentracao'>{detail.concentration}</p>
                                <p className='cardDescricao'>{lede}</p>
                                {detail.price != null && (
                                    <p className='cardPreco'>
                                        {detail.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                    </p>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Vitrine

