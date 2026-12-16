import './index.css'
import { useState } from 'react'
import { Link } from 'react-router'

const VAZIO = { nome: '', email: '', telefone: '', senha: '', confirmarSenha: '' }

// Formata o telefone enquanto digita: (11) 91234-5678
function mascararTelefone(valor) {
    const numeros = valor.replace(/\D/g, '').slice(0, 11)
    if (numeros.length <= 2) return numeros
    if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`
    if (numeros.length <= 10) return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`
}

function validar(dados) {
    const erros = {}
    if (dados.nome.trim().length < 3) erros.nome = 'Informe seu nome completo.'
    if (!/^\S+@\S+\.\S+$/.test(dados.email)) erros.email = 'Informe um e-mail válido.'
    if (dados.telefone.replace(/\D/g, '').length < 10) erros.telefone = 'Informe um telefone com DDD.'
    if (dados.senha.length < 6) erros.senha = 'A senha precisa ter pelo menos 6 caracteres.'
    if (dados.confirmarSenha !== dados.senha) erros.confirmarSenha = 'As senhas não conferem.'
    return erros
}

function Cadastro() {
    const [dados, setDados] = useState(VAZIO)
    const [erros, setErros] = useState({})
    const [cadastrado, setCadastrado] = useState(null)

    const alterar = (evento) => {
        const { name, value } = evento.target
        setDados((atual) => ({ ...atual, [name]: name === 'telefone' ? mascararTelefone(value) : value }))
        // Some com a mensagem de erro do campo assim que a pessoa volta a digitar
        if (erros[name]) setErros((atual) => ({ ...atual, [name]: undefined }))
    }

    const enviar = (evento) => {
        evento.preventDefault()
        const novosErros = validar(dados)
        setErros(novosErros)
        if (Object.keys(novosErros).length > 0) return

        // Ainda não há servidor: só confirma o cadastro na tela (a senha não é guardada)
        setCadastrado(dados.nome.trim().split(' ')[0])
        setDados(VAZIO)
    }

    if (cadastrado) {
        return (
            <section className='cadastro'>
                <h2 className='tituloPagina'>Bem-vindo(a), {cadastrado}!</h2>
                <p className='cadastroTexto'>Seu cadastro foi realizado com sucesso.</p>
                <Link className='linkVoltar' to='/'>Ver perfumes</Link>
            </section>
        )
    }

    const campos = [
        { name: 'nome', rotulo: 'Nome completo', type: 'text', autoComplete: 'name' },
        { name: 'email', rotulo: 'E-mail', type: 'email', autoComplete: 'email' },
        { name: 'telefone', rotulo: 'Telefone', type: 'tel', autoComplete: 'tel', placeholder: '(11) 91234-5678' },
        { name: 'senha', rotulo: 'Senha', type: 'password', autoComplete: 'new-password' },
        { name: 'confirmarSenha', rotulo: 'Confirmar senha', type: 'password', autoComplete: 'new-password' },
    ]

    return (
        <section className='cadastro'>
            <h2 className='tituloPagina'>Criar conta</h2>
            <p className='cadastroTexto'>Cadastre-se para acompanhar seus pedidos na Amê Grasse.</p>

            <form className='cadastroForm caixa' onSubmit={enviar} noValidate>
                {campos.map(({ name, rotulo, ...props }) => (
                    <div key={name} className='cadastroCampo'>
                        <label htmlFor={name}>{rotulo}</label>
                        <input
                            id={name}
                            name={name}
                            value={dados[name]}
                            onChange={alterar}
                            aria-invalid={Boolean(erros[name])}
                            aria-describedby={erros[name] ? `${name}-erro` : undefined}
                            {...props}
                        />
                        {erros[name] && (
                            <span id={`${name}-erro`} className='cadastroErro'>{erros[name]}</span>
                        )}
                    </div>
                ))}

                <button type='submit' className='botaoPrimario cadastroBotao'>Cadastrar</button>
            </form>
        </section>
    )
}

export default Cadastro
