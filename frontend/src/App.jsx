
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import EditBookPage from './pages/EditBookPage';
import LoginPage from './pages/LoginPage';
import ContactPage from './pages/ContactPage';
import ErrorPage from './pages/ErrorPage';

import {
  getBooks,
  createBook,
  deleteBookById
} from './services/bookService';

import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadBooks() {
      try {
        const data = await getBooks(controller.signal);
        setBooks(data);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('Impossible de charger les livres.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBooks();

    return () => controller.abort();
  }, []);

  async function addBook(newBook) {
    try {
      const savedBook = await createBook(newBook);
      setBooks((previousBooks) => [...previousBooks, savedBook]);
      alert('Livre ajouté avec succès !');
    } catch (err) {
      alert("Erreur lors de l'ajout du livre.");
      console.error(err);
    }
  }

  async function deleteBook(id) {
    try {
      await deleteBookById(id);
      setBooks((previousBooks) =>
        previousBooks.filter((book) => book._id !== id)
      );
      alert('Livre supprimé avec succès !');
    } catch (err) {
      alert('Erreur lors de la suppression du livre.');
      console.error(err);
    }
  }

  return (
    <div>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<HomePage totalBooks={books.length} />}
        />

        <Route
          path="/books"
          element={
            <BooksPage
              books={books}
              addBook={addBook}
              deleteBook={deleteBook}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/books/:id"
          element={<BookDetailsPage />}
        />

        <Route
          path="/books/:id/edit"
          element={<EditBookPage />}
        />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </div>
  );
}

export default App;
