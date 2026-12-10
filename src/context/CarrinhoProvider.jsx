import { useEffect, useMemo, useState } from 'react'
import { CarrinhoContext } from './carrinhoContext'

const CHAVE_STORAGE = 'ame-grasse-sacola'

// Lê a sacola salva no navegador (se existir) para não perder os itens ao recarregar a página
function carregarSacola() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE))
        return Array.isArray(salvo) ? salvo : []
    } catch {
        return []
    }
}

// Guarda a sacola e disponibiliza as ações para o site inteiro
function CarrinhoProvider({ children }) {
    const [itens, setItens] = useState(carregarSacola)

    useEffect(() => {
        localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens))
    }, [itens])

    const valor = useMemo(() => {
        // produto: { chave, nome, casa, imagem, preco (null = a consultar), volume }
        const adicionar = (produto) => {
            setItens((atual) => {
                const existente = atual.find((item) => item.chave === produto.chave)
                if (existente) {
                    return atual.map((item) =>
                        item.chave === produto.chave ? { ...item, quantidade: item.quantidade + 1 } : item
                    )
                }
                return [...atual, { ...produto, quantidade: 1 }]
            })
        }

        const alterarQuantidade = (chave, quantidade) => {
            setItens((atual) =>
                quantidade <= 0
                    ? atual.filter((item) => item.chave !== chave)
                    : atual.map((item) => (item.chave === chave ? { ...item, quantidade } : item))
            )
        }

        const remover = (chave) => setItens((atual) => atual.filter((item) => item.chave !== chave))
        const limpar = () => setItens([])

        const totalItens = itens.reduce((soma, item) => soma + item.quantidade, 0)

        // Valor parcial: soma só os perfumes que têm preço; os "a consultar" ficam de fora
        const comPreco = itens.filter((item) => item.preco != null)
        const totalPreco = comPreco.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
        const itensConsulta = itens
            .filter((item) => item.preco == null)
            .reduce((soma, item) => soma + item.quantidade, 0)

        return { itens, adicionar, alterarQuantidade, remover, limpar, totalItens, totalPreco, itensConsulta }
    }, [itens])

    return <CarrinhoContext.Provider value={valor}>{children}</CarrinhoContext.Provider>
}

export default CarrinhoProvider
