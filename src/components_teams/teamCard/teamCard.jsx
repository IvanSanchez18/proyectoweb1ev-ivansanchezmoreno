import "./teamCard.scss"

function teamCard(props) {
    let name = props.name != undefined && props.name != null ? props.name : "Undefined";
    let main_color = props.main_color != undefined && props.main_color != null ? props.main_color : "#ffffff";
    let secondary_color = props.secondary_color != undefined && props.secondary_color != null ? props.secondary_color : "#000000";

    const gradientStyle = {
        "--main-color": main_color,
        "--secondary-color": secondary_color,
    };

    return (
        <div className="team-card" onClick={props.onClick}>
            <p className="team-name">{name}</p>
            <div className="team-images" style={gradientStyle}>
                {props.team_image && (
                    <img
                        src={props.team_image}
                        alt={`Escudo del ${name}`}
                        className="team-image"
                    />
                )}
                {props.stadium_render && (
                    <img
                        src={props.stadium_render}
                        alt={`Estadio renderizado del ${name}`}
                        className="team-image"
                    />
                )}
            </div>
        </div>
    );
}

export default teamCard;