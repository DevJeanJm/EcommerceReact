import './navbar.css'
import { NavLink } from 'react-router'

const links = [
    { to: '/', texto: 'Perfumes Nicho' },
    { to: '/exclusivos', texto: 'Perfumes Exclusivos' },
]

function Navbar() {
    return (
        <nav className="navbar">
            <ul>
                {links.map(({ to, texto }) => (
                    <li key={to}>
                        {/* "end" faz o link "/" ficar ativo só na página inicial */}
                        <NavLink to={to} end>
                            {texto}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navbar
