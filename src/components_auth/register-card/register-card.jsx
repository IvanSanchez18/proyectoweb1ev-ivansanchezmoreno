import { useEffect, useState } from 'react';
import './register-card.scss';
import { registerUser } from "../../services/apiService.js";

function registerCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    const dropZone = document.getElementById("drop-zone");
    if (!dropZone) return;

    const inputElement = dropZone.querySelector(".drop-zone__input");

    dropZone.addEventListener("click", () => inputElement.click());

    inputElement.addEventListener("change", () => {
      if (inputElement.files.length) {
        dropZone.querySelector(".drop-zone__prompt").textContent =
          inputElement.files[0].name;
      }
    });

    dropZone.addEventListener("dragover", e => {
      e.preventDefault();
      dropZone.classList.add("drop-zone--over");
    });

    ["dragleave", "dragend"].forEach(type => {
      dropZone.addEventListener(type, () =>
        dropZone.classList.remove("drop-zone--over")
      );
    });

    dropZone.addEventListener("drop", e => {
      e.preventDefault();
      if (e.dataTransfer.files.length) {
        inputElement.files = e.dataTransfer.files;
        dropZone.querySelector(".drop-zone__prompt").textContent =
          e.dataTransfer.files[0].name;
      }
      dropZone.classList.remove("drop-zone--over");
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.target));

    const { data, error } = await registerUser(formData);

    if (error) {
      alert("Error en el registro: " + error.message);
    } else {
      alert("Registro exitoso. Revisa tu correo para confirmar la cuenta.");
    }
  };

  return (
    <section className="register-container">
      <div className="register-card">
        <h2>Registro de Usuario</h2>
        <form className="register-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="name">Nombre <span className='cl-red'>*</span></label>
            <input type="text" id="name" name="name" required />
          </div>

          <div className="form-group">
            <label htmlFor="last_name">Apellido</label>
            <input type="text" id="last_name" name="last_name" />
          </div>

          <div className="form-group">
            <label htmlFor="alias">Alias <span className='cl-red'>*</span></label>
            <input type="text" id="alias" name="alias" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo electrónico <span className='cl-red'>*</span></label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Teléfono <span className='cl-red'>*</span></label>
            <input type="tel" id="phone" name="phone" required />
          </div>

          <div className="form-group password-group">
            <label htmlFor="password">Contraseña <span className='cl-red'>*</span></label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={showPassword ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"}></i>
              </button>
            </div>
          </div>

          <div className="form-group password-group">
            <label htmlFor="confirm_password">Confirmar Contraseña <span className='cl-red'>*</span></label>
            <div className="password-wrapper">
              <input
                type={showConfirm ? "text" : "password"}
                id="confirm_password"
                name="confirm_password"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                <i className={showConfirm ? "fa-solid fa-eye" : "fa-solid fa-eye-slash"}></i>
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="gender">Género <span className='cl-red'>*</span></label>
            <select id="gender" name="gender" required>
              <option value="">Selecciona...</option>
              <option value="male">Hombre</option>
              <option value="female">Mujer</option>
              <option value="other">Otro</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="role">Rol <span className='cl-red'>*</span></label>
            <select id="role" name="role" required>
              <option value="">Selecciona...</option>
              <option value="admin">Administrador</option>
              <option value="editor">Editor</option>
              <option value="user">Usuario</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Descripción</label>
            <textarea id="description" name="description" rows="3"></textarea>
          </div>

          <button type="submit" className="btn-submit">Registrarse</button>
        </form>
      </div>
    </section>
  );
}

export default registerCard;
