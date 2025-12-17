import "./collaboratorCard.scss"

function collaboratorCard(props) {
  return (
    <div className="col-6 col-md-4 col-lg-2 mb-4 collaborator-card">
      <img src={props.image} alt={props.name} className="img-fluid" />
      <p className="mt-2 mb-0">{props.name}</p>
    </div>
  );
}

export default collaboratorCard;