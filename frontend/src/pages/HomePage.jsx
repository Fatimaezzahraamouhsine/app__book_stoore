
export default function HomePage({ totalBooks }) {
  return (
    <div>
      <h1>Bienvenue dans Book Store</h1>

      <p>Découvrez notre collection de livres.</p>

      <h2>Notre catalogue contient {totalBooks} livres.</h2>
    </div>
  );
}
