import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket, faBars, faTimes, faHome, faBox, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import './Menu.css';

function Menu() {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo" onClick={closeMenu}>
                    <FontAwesomeIcon icon={faRocket} /> MeuProjeto
                </Link>
                
                <div className="menu-icon" onClick={toggleMenu}>
                    <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
                </div>

                <ul className={menuOpen ? 'nav-menu active' : 'nav-menu'}>
                    <li>
                        <Link 
                            to="/" 
                            className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
                            onClick={closeMenu}
                        >
                            <FontAwesomeIcon icon={faHome} /> Home
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/produtos" 
                            className={location.pathname === '/produtos' ? 'nav-link active' : 'nav-link'}
                            onClick={closeMenu}
                        >
                            <FontAwesomeIcon icon={faBox} /> Produtos
                        </Link>
                    </li>
                    <li>
                        <Link 
                            to="/contatos" 
                            className={location.pathname === '/contatos' ? 'nav-link active' : 'nav-link'}
                            onClick={closeMenu}
                        >
                            <FontAwesomeIcon icon={faEnvelope} /> Contato
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default Menu;