import React from "react"
import '../hojas-de-estilo/Boton_gestion.css';

function Boton_gestion(props) {
    return(
        <div className="contenedor-boton_gestion">
            <div className="texto-boton_gestion">
                <button>{props.texto}</button>
            </div>
        </div>
    );
}

export default Boton_gestion