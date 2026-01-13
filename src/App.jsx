import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [book, setBook] = useState([]);
  const [search, setSearch] = useState("");

  const searchBook = async (query) => {
    if (!query.trim()) {
      setBook([]);
      return;
    }

    const result = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );

    setBook(result.data.items || []);
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      searchBook(search);
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  return (
    <div className="App">
      <h1>Find a Book</h1>

      <input
        type="text"
        placeholder="Enter a book"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {book.map((b) => (
          <li key={b.id}>{b.volumeInfo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
