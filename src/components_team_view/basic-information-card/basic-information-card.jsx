import "./basic-information-card.scss"

function basicInformationCard(props) {
    return (
        <>
            <div className='basic-information-container'>
                <img src={props.team_image} alt={`Escudo del ${props.name}`} />
                <div className='basic-information-card'>
                    <div className='basic-information-name'>
                        <p>{props.name}</p>
                    </div>
                    <div className='basic-information-data'>
                        <div>
                            <p>Año de fundación</p>
                            <p>{props.founded_year}</p>
                        </div>
                        <div>
                            <p>Provincia</p>
                            <p>{props.province}</p>
                        </div>
                        <div>
                            <p>Estadio</p>
                            <p>{props.stadium}</p>
                        </div>
                        <div>
                            <p>Presidente</p>
                            <p>{props.president}</p>
                        </div>
                        <div>
                            <p>Ciudad</p>
                            <p>{props.city}</p>
                        </div>
                        <div>
                            <p>Web oficial</p>
                            <a href={props.website}>{props.website}</a>
                        </div>
                    </div>
                </div>
            </div>
            <img src={props.stadium_image} alt={`Imagen del ${props.stadium}`} />
        </>
    );
}

export default basicInformationCard;