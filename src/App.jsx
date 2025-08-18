import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  useEffect(() => {
    fetchBooks();
  }, [query]);

  const fetchBooks = async () => {
    try {
      const response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      console.log(response.data.items);
      setBooks(response.data.items);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="App">
      {/* start coding here */}
      <h1>Find a book</h1>
      <input
        type="text"
        placeholder="Search for a book"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="book-list">
        {books.map((book) => (
          <ul className="book-item" key={book.id}>
            <li>{book.volumeInfo.title}</li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default App;
