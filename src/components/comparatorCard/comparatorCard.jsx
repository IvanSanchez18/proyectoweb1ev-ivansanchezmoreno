import "./comparatorCard.scss"

function comparatorCard() {
    return (
        <div className="comparator-card text-center flex-fill">
            <h3 className="comparator-heading">Comparador de equipos</h3>

            <div className="d-flex justify-content-center align-items-center my-3">
                <div className="team-placeholder">
                    <img src="https://1000marcas.net/wp-content/uploads/2025/04/Signo-de-interrogacion.png" alt="Equipo 1" />
                </div>
                <span className="vs-text mx-3">VS</span>
                <div className="team-placeholder">
                    <img src="https://1000marcas.net/wp-content/uploads/2025/04/Signo-de-interrogacion.png" alt="Equipo 2" />
                </div>
            </div>

            <div className="row justify-content-center">
                <div className="col-10 mb-3">
                    <input type="text" className="form-control comparator-input" placeholder="Buscar equipo" />
                </div>
                <div className="col-10 mb-3">
                    <input type="text" className="form-control comparator-input" placeholder="Buscar equipo" />
                </div>
            </div>

            <button className="btn btn-dark mt-2" disabled>Comparar</button>
        </div>
    );
}

export default comparatorCard;