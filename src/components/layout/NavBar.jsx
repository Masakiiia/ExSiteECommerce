import "/src/components/layout/NavBar.css"
import {NavLink} from "react-router";
export default function NavBar(){
    return (
        <nav aria-label="Navigation principale">
            <ul>
                <li><NavLink to="/" end>Accueil</NavLink></li>
                <li><NavLink to="/catalogue">Catalogue</NavLink></li>
                <li><NavLink to="/selection">Sélection</NavLink></li>
            </ul>
        </nav>
    )
}