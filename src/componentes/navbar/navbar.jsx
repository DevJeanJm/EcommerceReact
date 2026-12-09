import './navbar.css'

// Os links levam às seções da página. Quando houver páginas separadas,
// troque por rotas (ex.: react-router).
const links = [
    { href: '#nicho', texto: 'Perfumes Nicho' },
    { href: '#arabes', texto: 'Perfumes Árabes' },
    { href: '#exclusivos', texto: 'Perfumes Exclusivos' },
]

function Navbar() {
    return (
        <nav className="navbar">
            <ul>
                {links.map(({ href, texto }) => (
                    <li key={href}>
                        <a href={href}>{texto}</a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar
