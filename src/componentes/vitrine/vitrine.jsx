import './vitrine.css'
import axios from 'axios'
import { useEffect, useState } from 'react'
import CardPerfume from '../cardPerfume/cardPerfume'

// Busca os perfumes de uma API e mostra em grade.
// "colecao" identifica a vitrine (nicho, exclusivos...) e vira o id da seção
function Vitrine({ url, titulo, colecao }) {
    const [perfumes, setPerfumes] = useState([])
    const [status, setStatus] = useState('carregando') // 'carregando' | 'erro' | 'pronto'

    useEffect(() => {
        const controller = new AbortController()

        const buscarPerfumes = async () => {
            setStatus('carregando')
            try {
                const res = await axios.get(url, { signal: controller.signal })
                const lista = Array.isArray(res.data) ? res.data : []
                setPerfumes(lista.filter((item) => item?.detail?.name))
                setStatus('pronto')
            } catch (err) {
                if (axios.isCancel(err)) return
                console.error('Erro ao carregar perfumes:', err)
                setStatus('erro')
            }
        }

        buscarPerfumes()
        return () => controller.abort()
    }, [url])

    return (
        <section id={colecao} className='vitrine'>
            <h2 className='tituloPagina'>{titulo}</h2>

            {status === 'carregando' && <p className='textoStatus'>Carregando perfumes...</p>}
            {status === 'erro' && <p className='textoStatus'>Erro ao carregar perfumes.</p>}

            {status === 'pronto' && (
                <ul className='vitrineGrid'>
                    {perfumes.map((perfume) => (
                        <CardPerfume key={perfume.id} perfume={perfume} colecao={colecao} />
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Vitrine
