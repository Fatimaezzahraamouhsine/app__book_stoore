
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById, updateBook } from '../services/bookService';

export default function EditBookPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBook() {
      try {
        const book = await getBookById(id);
        setTitle(book.title);
        setAuthor(book.author);
        setPrice(book.price);
      } catch (error) {
        alert('Impossible de charger le livre.');
      } finally {
        setLoading(false);
      }
    }

    loadBook();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title || !author || !price || Number(price) <= 0) {
      alert('Veuillez remplir tous les champs correctement.');
      return;
    }

    try {
      await updateBook(id, {
        title,
        author,
        price: Number(price)
      });

      alert('Livre modifié avec succès !');
      navigate('/books');
    } catch (error) {
      alert('Erreur lors de la modification.');
      console.error(error);
    }
  }

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Modifier un livre</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Auteur"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="number"
          placeholder="Prix"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </div>
  );
}
