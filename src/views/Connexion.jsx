import { useState } from "react";
import Nav from "../components/Nav";

export default function Connexion({onSubmit}) {
  const [email, SetEmail] = useState("");
  const [password, SetPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Tentative de connexion avec:", { email, password });
    // Ici vous pouvez ajouter la logique de connexion
    if (onSubmit) {
      onSubmit({ email, password });
    }
  };

  return (
    <>
      <Nav />
      <div className="form-container">
        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Connexion</h2>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              className="form-control"
              name="email"
              id="email"
              onChange={(event) => SetEmail(event.target.value)}
              value={email}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Mot de passe
            </label>
            <input
              type="password"
              className="form-control"
              name="password"
              id="password"
              onChange={(event) => SetPassword(event.target.value)}
              value={password}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-modern">
            Se connecter
          </button>
        </form>
      </div>
    </>
  );
}
