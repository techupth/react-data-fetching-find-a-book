import "./App.css";
import { useState , useEffect } from "react";
import axios from "axios";
import React from "react";

  const App = () => {
    
  const [books, setBooks] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if(text){
      fetchbooks(text);
      
    }
  }, [text]);

  const fetchbooks = async(queryIn) => {
    let query = `${encodeURIComponent(queryIn ?? "")}`;
  try {
    
    const res = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${query}`);
    if(res.status === 200){
      setBooks(res.data.items);
    }
   
  } catch (err) {
    console.error("Error fetching products:", err);
  }
};

    const handleInputChange = (e) => {
      setText(e.target.value);
    };
    return (
      
    <div className="App">
    <h1>Find a Book</h1>
    <input 
    value={text}
    onChange={handleInputChange}
    />
    {books && books.map((book) => (
      <div key={book.id}>{book.volumeInfo.title}</div>
    ))}

  </div>
     
    )
  }
  
  export default App
  