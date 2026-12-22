
import { useState } from 'react';
import BookCard from '../components/BookCard';
import BookForm from '../components/BookForm';

export default function BooksPage({
  books,
  addBook,
  deleteBook,
  loading,
  error
}) {
  const [search, setSearch] = useState('');

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Catalogue des livres</h1>

      <BookForm onAdd={addBook} />

      <input
        type="text"
        placeholder="Rechercher un livre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Chargement des livres...</p>}

      {error && <p>{error}</p>}

      {loading && (
  <p className="loading">Chargement des livres...</p>
)}

{error && (
  <p className="error">{error}</p>
)}

      {!loading && !error && filteredBooks.map((book) => (
        <BookCard
          key={book._id}
          id={book._id}
          title={book.title}
          author={book.author}
          price={book.price}
          onDelete={() => deleteBook(book._id)}
        />
      ))}
    </div>
  );
}
