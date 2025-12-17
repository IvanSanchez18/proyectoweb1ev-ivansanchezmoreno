import { useState } from "react";
import "./avatar-section.scss";
import AvatarConfirmed from "../avatar-confirmed/avatar-confirmed.jsx";
import { uploadCustomAvatar, updateUserAvatar } from "../../services/apiService.js";
import { useAuth } from "../../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "LaLiga 25/26",
    avatars: Array.from({ length: 20 }, (_, i) =>
      `https://ivlbixqoumshfchhcwjn.supabase.co/storage/v1/object/public/avatar-players/${i + 1}.jpg`
    ),
  },
  {
    name: "LaLiga Hypermotion 25/26 Próximamente...",
    avatars: Array.from({ length: 22 }, (_, i) =>
      `https://ivlbixqoumshfchhcwjn.supabase.co/storage/v1/object/public/avatar-players/${i + 21}.jpg`
    ),
  },
  {
    name: "Liga F 25/26 Próximamente...",
    avatars: Array.from({ length: 16 }, (_, i) =>
      `https://ivlbixqoumshfchhcwjn.supabase.co/storage/v1/object/public/avatar-players/${i + 43}.jpg`
    ),
  },
];

export default function AvatarSection({ onConfirm }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingAvatar, setPendingAvatar] = useState(null);

  const handleSelect = (src) => {
    setSelectedAvatar(src);
    setUploadedFile(null);
    setPreview(null);
  };

  const handleFileChange = (e) => {
    if (e.target.files.length) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setPreview(URL.createObjectURL(file));
      setSelectedAvatar(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) {
      const file = e.dataTransfer.files[0];
      setUploadedFile(file);
      setPreview(URL.createObjectURL(file));
      setSelectedAvatar(null);
    }
  };

  const handleConfirm = async () => {
    let finalAvatarUrl = selectedAvatar;

    if (!finalAvatarUrl && uploadedFile) {
      const { url, error } = await uploadCustomAvatar(user.id, uploadedFile);
      if (error) return;
      finalAvatarUrl = url;
    }

    if (finalAvatarUrl) {
      setPendingAvatar(finalAvatarUrl);
      setShowConfirmModal(true);
    }
    navigate
  };

  return (
    <section className="avatar-container">
      <div className="avatar-card">
        <h2>Elige tu Avatar</h2>

        {categories.map((cat) => (
          <div className="avatar-category" key={cat.name}>
            <h3>{cat.name}</h3>
            <div className="avatar-carousel">
              {cat.avatars.map((src) => (
                <div
                  key={src}
                  className={`avatar-wrapper ${selectedAvatar === src ? "selected" : ""
                    }`}
                  onClick={() => handleSelect(src)}
                >
                  <img src={src} alt={cat.name} />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="avatar-category">
          <h3>Personalizado</h3>
          <div
            className="drop-zone"
            onClick={() => document.getElementById("avatar_upload").click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <span className="drop-zone__prompt">
              Arrastra tu imagen aquí o haz clic para seleccionar
            </span>
            <input
              type="file"
              id="avatar_upload"
              accept="image/*"
              className="drop-zone__input"
              onChange={handleFileChange}
            />
          </div>
          {preview && (
            <div className="preview">
              <img src={preview} alt="Avatar personalizado" />
            </div>
          )}
        </div>

        <button className="btn-submit" onClick={handleConfirm}>
          Confirmar Avatar
        </button>
      </div>

      {showConfirmModal && (
        <AvatarConfirmed
          currentAvatarUrl={user.avatar_url}
          newAvatarUrl={pendingAvatar}
          onConfirm={async () => {
            await updateUserAvatar(user.email, pendingAvatar);
            if (onConfirm) onConfirm(pendingAvatar);

            user.avatar_url = pendingAvatar;

            setShowConfirmModal(false);

            navigate(-1);

            setTimeout(() => {
              window.location.reload();
            }, 1);
          }}
          onCancel={() => setShowConfirmModal(false)}
        />
      )}
    </section>
  );
}
