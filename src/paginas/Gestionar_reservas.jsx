import Navbar from '../componentes/Navbar.jsx';
import Boton_gestion from '../componentes/Boton_gestion.jsx';
import '../hojas-de-estilo/Gestionar_reservas.css';



function Gestionar_reservas() {
  return (
    <div>

      <Navbar />

      <div className="contenedor-gr">

        <div className="izquierda-gr">
          <h1>Gestión de reservas</h1>
        </div>

        <div className="derecha-gr">

          <h2>Elige una acción a realizar</h2>

          <div className="cartas">

            <Boton_gestion
            texto='Administrar reservas'/>
            <Boton_gestion
            texto='Gestionar Horarios'/>
            <Boton_gestion
            texto='Calendario de reservas realizadas'/>
           
          </div>

        </div>

      </div>

    </div>
  );
}

export default Gestionar_reservas;