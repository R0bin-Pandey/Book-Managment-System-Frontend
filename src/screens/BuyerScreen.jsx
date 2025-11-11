// src/screens/BuyerScreen.jsx
import { useEffect, useState, useContext } from "react";
import axios from "../api";
import { AuthContext } from "../context/AuthContext";

export default function BuyerScreen() {
  const { user } = useContext(AuthContext); // buyer info from login
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleBuy = (bookId) => {
    axios.post("/orders/place", { buyer_id: user.id })
      .then(res => {
        if (res.data.placed) {
          setMessage("Purchase successful!");
          // optional: refresh orders/cart
        }
      })
      .catch(err => setMessage("Error placing order"));
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Books for Sale</h1>
      {message && <div className="mb-4 p-2 bg-green-200 text-green-800 rounded">{message}</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.map(book => (
          <div key={book.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{book.title}</h2>
            <p className="text-sm text-gray-600">By: {book.seller_name}</p>
            <p className="mt-2">{book.description}</p>
            <p className="mt-2 font-bold">₹{book.price}</p>
            <p className="mt-1 text-sm text-gray-500">Stock: {book.stock}</p>
            <button 
              onClick={() => handleBuy(book.id)}
              className="mt-2 w-full bg-blue-500 text-white py-1 rounded hover:bg-blue-600"
            >
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
