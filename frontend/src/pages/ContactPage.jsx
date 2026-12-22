export default function ContactPage() {
  const envoyerMessage = (e) => {
    e.preventDefault();
    alert("Votre message a été envoyé avec succès !");
  };

  return (
    <div className="contact-container">
      <div className="contact-card">
        <h1>Contact</h1>

        <p>Envoyez-nous un message concernant la librairie.</p>

        <form onSubmit={envoyerMessage}>
          <label>Nom</label>
          <input type="text" placeholder="Votre nom" required />

          <label>Email</label>
          <input
            type="email"
            placeholder="exemple@email.com"
            required
          />

          <label>Message</label>
          <textarea
            placeholder="Votre message..."
            rows="3"
            required
          />

          <button type="submit">Envoyer</button>
        </form>
      </div>
    </div>
  );
}