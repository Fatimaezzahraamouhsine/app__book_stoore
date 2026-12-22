
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Book Store</h2>

      <div>
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/books">Livres</NavLink>
        <NavLink to="/login">Connexion</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
