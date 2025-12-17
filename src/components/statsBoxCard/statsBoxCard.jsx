import "./statsBoxCard.scss";

function statsBoxCard(props) {
  let alias = props.alias != undefined && props.alias != null ? props.alias : "Undefined";
  let description_stat = props.description_stat != undefined && props.description_stat != null ? props.description_stat : "Undefined";
  let stat_number = props.stat_number != undefined && props.stat_number != null ? props.stat_number : -1;
  let nationality = props.nationality != undefined && props.nationality != null ? props.nationality : "Undefined";
  let player_image = props.player_image != undefined && props.player_image != null ? props.player_image : "Undefined";
  let team_image = props.team_image != undefined && props.team_image != null ? props.team_image : "Undefined";
  let flag_image = props.flag_image != undefined && props.flag_image != null ? props.flag_image : "public/images/signo-de-interrogacion.png";

  return (
    <div className="stats-box-card" onClick={props.onClick}>
      <p>{description_stat}</p>
      <div className="stats-images">
        {player_image && (
          <img
            className="avatar"
            src={player_image}
            alt={`Foto de ${alias}`}
          />
        )}
        <div>
          {team_image && (
            <img
              src={team_image}
              alt={`Escudo del equipo de ${alias}`}
            />
          )}
          {nationality && (
            <img
              src={flag_image}
              alt={`Bandera de ${nationality}`}
            />
          )}
        </div>
      </div>
      <p>{alias}</p>
      <p>{stat_number}</p>
    </div>
  );
}

export default statsBoxCard;