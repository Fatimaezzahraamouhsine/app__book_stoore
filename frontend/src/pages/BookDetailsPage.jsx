
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById } from '../services/bookService';

export default function BookDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBook() {
      try {
        const data = await getBookById(id, controller.signal);
        setBook(data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Impossible de charger ce livre.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBook();

    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Chargement...</p>;

  if (error) return <p>{error}</p>;

  if (!book) return <p>Livre introuvable.</p>;

  return (
    <div>
      <h1>Détails du livre</h1>

      <h2>{book.title}</h2>

      <p>Auteur : {book.author}</p>

      <p>Prix : {book.price} DH</p>

      <p>Date de publication : {book.published_date}</p>

      <button onClick={() => navigate('/books')}>
        Retour au catalogue
      </button>
    </div>
  );
}
