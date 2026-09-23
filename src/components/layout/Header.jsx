
import '../styles/components.css';

import { Link } from 'react-router-dom';

function Header() {
    return(
        <header>
            <nav className='header'>

                {/* Ajouter un SVG de profil */}

                <Link to="/" className='header-element'>Accueil</Link> {/*Link to*/} {/*Css : element after*/}
                <Link to="/projets" className='header-element'>Projets</Link>
                <Link to="/contact" className='header-element'>Contact</Link>
            </nav>
        </header>
    );
}
export default Header;