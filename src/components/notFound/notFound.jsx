import { Link } from "react-router-dom";
import "./notFound.scss";

function notFound() {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <img
          src="../public/images/FueraDelJuego-Logo.png"
          alt="Logo FueraDelJuego"
          className="not-found-logo"
        />

        <h1>404</h1>
        <p>Lo sentimos, no encontramos la página que buscas.</p>

        <Link to="/" className="btn-back-home">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default notFound;
