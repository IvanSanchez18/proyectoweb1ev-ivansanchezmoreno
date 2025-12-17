import "./collaboratorContainer.scss";
import CollaboratorCard from "../collaboratorCard/collaboratorCard";

function collaboratorContainer(props) {
  let name = props.name != undefined && props.name != null ? props.name : "Undefined";
  let image = props.image != undefined && props.image != null ? props.image : "public/images/signo-de-interrogacion.png";

  return (
    <CollaboratorCard
      name={name}
      image={image}
    />
  );
}

export default collaboratorContainer;
