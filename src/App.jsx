import React, { useState } from "react";
import "./App.css";

function App() { 

  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault(); // ป้องกันการโหลดหน้าเว็บ
    if (!query) {
      return
    }

    setLoading(true);
    setError(null);
    setBooks([]);

    try{
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );

      if (!response.ok) {
        throw new Error("อาจจะยังไม่เจอน้า");
      }

      const data = await response.json();   // แปลงข้อมูลที่ตอบกลับมาเป็น JSON
      setBooks(data.items || []);           // อัปเดต State ของหนังสือด้วยข้อมูลที่ได้รับ (ถ้าไม่มีข้อมูลให้เป็น array ว่าง)
    }
    catch (err) {
      setError(err.message);  // หากเกิดข้อผิดพลาด, ให้เก็บข้อความของข้อผิดพลาดไว้ใน State
    }
    finally {
      setLoading(false); // สิ้นสุดการโหลด ไม่ว่าจะสำเร็จหรือเกิดข้อผิดพลาด
    }
}; 


return(

  <div className="App">

    <header>
      <h1>Find a Book</h1>
    </header>

    <main>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., react js"
        />
        <button type="submit">Search</button>

      </form>

      { loading && <p>Loading...</p>}
      { error && <p>{error}</p>}

      <ul>
        {books.map((book) => (
          <li key = {book.id}>
            {book.volumeInfo.title}
          </li>
        ))}
      </ul>

    </main>

  </div>

);

}

export default App;
