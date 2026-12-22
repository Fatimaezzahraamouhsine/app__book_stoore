
import { useState } from 'react';

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !author || !price || Number(price) <= 0) {
      alert('Veuillez remplir tous les champs correctement.');
      return;
    }

    onAdd({
      title,
      author,
      price: Number(price),
    });

    setTitle('');
    setAuthor('');
    setPrice('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ajouter un livre</h2>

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

      <button type="submit">Ajouter</button>
    </form>
  );
}
