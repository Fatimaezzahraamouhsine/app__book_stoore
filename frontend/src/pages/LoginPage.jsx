function LoginPage() {
  const handleLogin = (e) => {
    e.preventDefault();
    alert("Formulaire de connexion envoyé !");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Connexion</h1>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="exemple@email.com"
            required
          />

          <label>Mot de passe</label>
          <input
            type="password"
            placeholder="********"
            required
          />

          <button type="submit">Se connecter</button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;