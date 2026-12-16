import './index.css'
import { useState } from 'react'
import { Link } from 'react-router'
import { useCarrinho } from '../../context/carrinho.js'
import { formatarMoeda } from '../../utils/preco.js'
import FotoPerfume from '../../componentes/fotoPerfume/fotoPerfume'

function Sacola() {
    const { itens, alterarQuantidade, remover, limpar, totalItens, totalPreco, itensConsulta } = useCarrinho()
    const [finalizado, setFinalizado] = useState(false)

    // Simulação: ainda não há pagamento de verdade, então só confirma e esvazia a sacola
    const finalizarCompra = () => {
        limpar()
        setFinalizado(true)
    }

    if (finalizado) {
        return (
            <section className='sacola'>
                <h2 className='tituloPagina'>Pedido recebido!</h2>
                <p className='textoStatus'>
                    Obrigado por comprar na Amê Grasse. Entraremos em contato para confirmar o pagamento
                    e os perfumes com preço a consultar.
                </p>
                <Link className='linkVoltar' to='/'>Continuar comprando</Link>
            </section>
        )
    }

    if (itens.length === 0) {
        return (
            <section className='sacola'>
                <h2 className='tituloPagina'>Sacola</h2>
                <p className='textoStatus'>Sua sacola está vazia.</p>
                <Link className='linkVoltar' to='/'>Ver perfumes</Link>
            </section>
        )
    }

    return (
        <section className='sacola'>
            <h2 className='tituloPagina'>Sacola</h2>

            <div className='sacolaConteudo'>
                <ul className='sacolaLista'>
                    {itens.map((item) => (
                        <li key={item.chave} className='sacolaItem caixa'>
                            <FotoPerfume nome={item.nome} imagem={item.imagem} className='sacolaImagem' />

                            <div className='sacolaInfo'>
                                <p className='textoCasa'>{item.casa}</p>
                                <h3 className='sacolaNome'>{item.nome}</h3>
                                {item.volume && <p className='textoSuave'>{item.volume} ml</p>}
                                <p className='textoSuave'>
                                    {item.preco != null ? (
                                        `${formatarMoeda(item.preco)} cada`
                                    ) : (
                                        <span className='textoConsulta'>Preço sob consulta</span>
                                    )}
                                </p>
                            </div>

                            <div className='sacolaQuantidade' aria-label={`Quantidade de ${item.nome}`}>
                                <button
                                    type='button'
                                    aria-label='Diminuir quantidade'
                                    onClick={() => alterarQuantidade(item.chave, item.quantidade - 1)}
                                >
                                    −
                                </button>
                                <span>{item.quantidade}</span>
                                <button
                                    type='button'
                                    aria-label='Aumentar quantidade'
                                    onClick={() => alterarQuantidade(item.chave, item.quantidade + 1)}
                                >
                                    +
                                </button>
                            </div>

                            <div className='sacolaSubtotal'>
                                {item.preco != null ? (
                                    formatarMoeda(item.preco * item.quantidade)
                                ) : (
                                    <span className='textoConsulta'>A consultar</span>
                                )}
                                <button type='button' className='sacolaRemover' onClick={() => remover(item.chave)}>
                                    Remover
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>

                <aside className='sacolaResumo caixa'>
                    <h3>Resumo do pedido</h3>

                    <dl>
                        <div>
                            <dt>Quantidade</dt>
                            <dd>{totalItens} {totalItens === 1 ? 'perfume' : 'perfumes'}</dd>
                        </div>
                        {itensConsulta > 0 && (
                            <div>
                                <dt>Preço a consultar</dt>
                                <dd>{itensConsulta} {itensConsulta === 1 ? 'perfume' : 'perfumes'}</dd>
                            </div>
                        )}
                        <div className='sacolaTotal'>
                            <dt>Valor parcial</dt>
                            <dd>{formatarMoeda(totalPreco)}</dd>
                        </div>
                    </dl>

                    {itensConsulta > 0 && (
                        <p className='sacolaAviso'>
                            O valor parcial não inclui os perfumes com preço a consultar. Entraremos em
                            contato com o valor final.
                        </p>
                    )}

                    <button type='button' className='botaoPrimario' onClick={finalizarCompra}>
                        Finalizar compra
                    </button>
                    <Link className='linkVoltar' to='/'>Continuar comprando</Link>
                </aside>
            </div>
        </section>
    )
}

export default Sacola
