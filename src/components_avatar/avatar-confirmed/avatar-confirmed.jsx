import "./avatar-confirmed.scss";

export default function AvatarConfirmed({ currentAvatarUrl, newAvatarUrl, onConfirm, onCancel }) {
  return (
    <div className="overlay-confirm">
      <div className="modal-card">
        <h2>Confirmar cambio de avatar</h2>

        <div className="avatar-comparison">
          <div className="avatar-box">
            <h3>Actual</h3>
            <img src={currentAvatarUrl} alt="Avatar actual" />
            <button className="btn-cancel" onClick={onCancel}>
              Cancelar
            </button>
          </div>
          <div className="avatar-box">
            <h3>Nuevo</h3>
            <img src={newAvatarUrl} alt="Nuevo avatar" />
            <button className="btn-submit" onClick={onConfirm}>
              Confirmar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
