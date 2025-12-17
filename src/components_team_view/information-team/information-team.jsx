import "./information-team.scss"
import BasicInformationCard from "../basic-information-card/basic-information-card";

function informationTeam(props) {
    let name = props.name != undefined && props.name != null ? props.name : "Undefined";
    let main_color = props.main_color != undefined && props.main_color != null ? props.main_color : "#ffffff";
    let founded_year = props.founded_year != undefined && props.founded_year != null ? props.founded_year : -1;
    let president = props.president != undefined && props.president != null ? props.president : "Undefined";
    let province = props.province != undefined && props.province != null ? props.province : "Undefined";
    let city = props.city != undefined && props.city != null ? props.city : "Undefined";
    let stadium = props.stadium != undefined && props.stadium != null ? props.stadium : "Undefined";
    let website = props.website != undefined && props.website != null ? props.website : "Undefined";
    let team_image = props.team_image != undefined && props.team_image != null ? props.team_image : "../../images/signo-de-interrogacion";
    let stadium_image = props.stadium_image != undefined && props.stadium_image != null ? props.stadium_image : "../../images/signo-de-interrogacion";

    const gradientStyle = {
        "--main-color": main_color,
    };

    return (
        <div className='information-team' style={gradientStyle}>
            <BasicInformationCard
                name={name}
                founded_year={founded_year}
                president={president}
                province={province}
                city={city}
                stadium={stadium}
                website={website}
                team_image={team_image}
                stadium_image={stadium_image}
            />
        </div>
    );
}

export default informationTeam;