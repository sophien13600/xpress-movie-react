export default function LoginForm() {
  return (
    <div className="form-container">
      <form action="/connexion" method="post" className="auth-form">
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
          />
        </div>
        <button type="submit" className="btn btn-primary btn-modern">
          Se connecter
        </button>
      </form>
    </div>
  );
}
