import "./player-card.scss"

function playerCard(props) {
    let name = props.name != undefined && props.name != null ? props.name : "Undefined";
    let team_name = props.team_name != undefined && props.team_name != null ? props.team_name : "Undefined";
    let height = props.height != undefined && props.height != null ? props.height : -1;
    let dorsal = props.dorsal != undefined && props.dorsal != null ? props.dorsal : -1;
    let weight = props.weight != undefined && props.weight != null ? props.weight : -1;
    let birth_date = props.birth_date != undefined && props.birth_date != null ? props.birth_date : 1111 - 11 - 11;
    let nationality = props.nationality != undefined && props.nationality != null ? props.nationality : "Undefined";
    let player_position = props.player_position != undefined && props.player_position != null ? props.player_position : "Undefined";
    let player_image = props.player_image != undefined && props.player_image != null ? props.player_image : "public/images/signo-de-interrogacion.png";
    let team_image = props.team_image != undefined && props.team_image != null ? props.team_image : "public/images/signo-de-interrogacion.png";
    let flag_image = props.flag_image != undefined && props.flag_image != null ? props.flag_image : "public/images/signo-de-interrogacion.png";

    return (
        <div className="player-card">
            <div className="player-main">
                <div className="player-info-left">

                    <div className="player-basic">
                        <p className="player-position">{player_position}</p>
                        <div className="player-team">
                            <img src={team_image} alt={`Escudo del ${team_name}`} className="team-shield" />
                            <p className="team-name">{team_name}</p>
                        </div>
                    </div>

                    <div className="player-extra">

                        <div className="player-nationality">
                            <img src={flag_image} alt={`Bandera de ${nationality}`} className="flag" />
                            <p>{nationality}</p>
                        </div>
                    </div>
                </div>

                <div className="player-avatar">
                    <img src={player_image} alt={`Imagen de ${name}`} />
                    <p className="player-name">{name}</p>
                    <p className="player-number">{dorsal}</p>
                </div>

            </div>

            <div className="player-stats">
                <div>
                    <p>Nacimiento</p>
                    <p>{birth_date}</p>
                </div>

                <div>
                    <p>Altura</p>
                    <p>{height}</p>
                </div>

                <div>
                    <p>Peso</p>
                    <p>{weight}</p>
                </div>
            </div>
        </div>
    );
}

export default playerCard;