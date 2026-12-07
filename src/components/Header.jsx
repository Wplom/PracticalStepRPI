import { Link, NavLink } from 'react-router-dom';

const menu = [
    { path: '/', title: 'Главная' },
    { path: '/features', title: 'Возможности' },
    { path: '/integrations', title: 'Интеграции' },
    { path: '/tarifs', title: 'Тарифы' },
    { path: '/docs', title: 'Документы' },
    { path: '/login', title: 'Войти' },
];

export default function Header() {
    return (
        <header className="site-header">
            <Link className="wordmark" to="/" >
                STACK
            </Link>

            <nav className="site-nav" >
                {menu.map(({ path, title }) => (
                    <NavLink key={path} to={path} end className="nav-link">
                        {title}
                    </NavLink>
                ))}
            </nav>

            <Link className="button contact-link" to="/contacts">
                Связаться
            </Link>
        </header>
    );
}