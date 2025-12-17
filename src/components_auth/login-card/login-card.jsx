import { useState } from "react";
import { supabase } from "../../services/supabaseClient.js";
import { Link, useNavigate } from "react-router-dom";
import "./login-card.scss";

const loginCard = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    const { data: userData } = await supabase.auth.getUser();

    if (userData?.user) {
      await supabase.from("users")
        .update({ auth_id: userData.user.id })
        .eq("email", userData.user.email);

      if (onLoginSuccess) onLoginSuccess(userData.user);
      navigate(-1);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Iniciar Sesión</h2>

          {errorMsg && <p className="cl-red">{errorMsg}</p>}

          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="tuemail@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group password-group">
            <label htmlFor="password">Contraseña <span className='cl-red'>*</span></label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          <button type="submit" className="btn-submit">Entrar</button>

          <p className="register-link">
            ¿No tienes cuenta?{" "}
            <Link to="/register">Crea una aquí</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default loginCard;