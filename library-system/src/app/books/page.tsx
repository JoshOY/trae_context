'use client';
import { useEffect, useState } from 'react';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');

  const fetchBooks = async () => {
    const res = await fetch(`/api/books?search=${search}`);
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, [search]);

  const handleBorrow = async (bookId: number) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to borrow books');
      return;
    }
    const res = await fetch('/api/borrow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ book_id: bookId })
    });
    const data = await res.json();
    if (!res.ok) alert(data.error);
    else {
      alert('Book borrowed successfully!');
      fetchBooks();
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Library Catalog</h1>
        <input
          type="text"
          placeholder="Search books..."
          className="border p-2 rounded w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book: any) => (
          <div key={book.id} className="bg-white p-4 rounded shadow flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
              <p className="text-sm text-gray-500 mt-2">Category: {book.category}</p>
              <p className="text-sm text-gray-500">ISBN: {book.isbn}</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <span className={`text-sm font-bold ${book.available_copies > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {book.available_copies} / {book.total_copies} Available
              </span>
              <button
                onClick={() => handleBorrow(book.id)}
                disabled={book.available_copies === 0}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400 hover:bg-blue-700 transition"
              >
                Borrow
              </button>
            </div>
          </div>
        ))}
      </div>
      {books.length === 0 && <p className="text-center text-gray-500 mt-10">No books found.</p>}
    </div>
  );
}
