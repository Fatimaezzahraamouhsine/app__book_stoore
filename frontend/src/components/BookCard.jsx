
import { Link } from 'react-router-dom';

export default function BookCard({
  id,
  title,
  author,
  price,
  onDelete
}) {
  return (
    <div className="book-card">
      <h3>{title}</h3>

      <p>Auteur : {author}</p>

      <p>Prix : {price} DH</p>

      <Link to={`/books/${id}`}>
        Voir les détails
      </Link>

      <br />

      <Link to={`/books/${id}/edit`}>
        <button type="button">Modifier</button>
      </Link>

      <button type="button" onClick={onDelete}>
        Supprimer
      </button>
    </div>
  );
}
