import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import { useAuth } from "../context/AuthContext";

export default function BookDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    API.get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const addToCart = () => {
    if (!user || user.role !== "buyer") return alert("Only buyers can purchase books");
    API.post("/cart/add", { buyer_id: user.id, book_id: book.id, quantity })
      .then(() => alert("Added to cart"))
      .catch((err) => console.error(err));
  };

  if (!book) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-md">
      <img src={book.image_url || "/default.png"} alt={book.title} className="w-full h-64 object-cover rounded-lg mb-4" />
      <h1 className="text-2xl font-bold text-blue-600">{book.title}</h1>
      <p className="mt-2 text-gray-700">{book.description}</p>
      <p className="mt-3 font-semibold">₹{book.price}</p>
      <p className="text-sm text-gray-500">Stock: {book.stock}</p>

      {user?.role === "buyer" && (
        <div className="mt-4 flex items-center gap-3">
          <input
            type="number"
            min="1"
            max={book.stock}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-20 p-2 border rounded"
          />
          <button
            onClick={addToCart}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg shadow hover:scale-105 transition"
          >
            🛒 Purchase
          </button>
        </div>
      )}
    </div>
  );
}
