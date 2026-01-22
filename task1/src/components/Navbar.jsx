import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg text-uppercase fixed-top p-4 custom-nav" id="mainNav">
      <div className="container">
        <Link className="navbar-brand text-white fw-bolder fs-2" to="/">Start Framework</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item mx-0 mx-lg-1">
              <NavLink className="nav-link py-2 px-3 rounded text-white fw-bold" to="/about">About</NavLink>
            </li>
            <li className="nav-item mx-0 mx-lg-1">
              <NavLink className="nav-link py-2 px-3 rounded text-white fw-bold" to="/portfolio">Portfolio</NavLink>
            </li>
            <li className="nav-item mx-0 mx-lg-1">
              <NavLink className="nav-link py-2 px-3 rounded text-white fw-bold" to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}