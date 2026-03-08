import React from "react"
import '../hojas-de-estilo/Navbar.css';
import { FaFacebook, FaInstagram, FaUser } from "react-icons/fa"; //npm install react-icons

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        PERUHUT
      </div>

      <div className="menu">
        <button>Reservas</button>
        <button>Carta</button>
      </div>

      <div className="iconos">
        <FaFacebook />
        <FaInstagram />
        <FaUser />
      </div>

    </nav>
  );
}

export default Navbar;