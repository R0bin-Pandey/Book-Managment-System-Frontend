import React from "react";
import { Link } from "react-router-dom";

export default function BookCard({ book, isSeller, onEdit, onDelete }) {
  return (
    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-3xl shadow-xl hover:shadow-2xl transition-transform transform hover:scale-105 flex flex-col justify-between h-full">
      {/* Book Image */}
      <img
        src={book.image_url || "/default.png"}
        alt={book.title}
        className="h-48 w-full object-cover rounded-2xl mb-5 shadow-inner"
      />

      {/* Book Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-yellow-900 mb-1">{book.title}</h3>
          <p className="text-sm text-yellow-700 mb-2">Seller: {book.seller_name}</p>
          <p className="font-semibold text-yellow-800">₹{book.price}</p>
          <p className="text-sm text-yellow-600 mt-1">Stock: {book.stock}</p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-col space-y-2">
          <Link
            to={`/book/${book.id}`}
            className="text-center bg-yellow-700 text-white py-2 rounded-xl hover:bg-yellow-800 transition font-semibold shadow-md"
          >
            View Details
          </Link>

          {isSeller && (
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => onEdit(book)}
                className="flex-1 bg-yellow-500 py-2 rounded-xl hover:bg-yellow-600 text-white font-medium shadow-md transition"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(book.id)}
                className="flex-1 bg-red-500 py-2 rounded-xl hover:bg-red-600 text-white font-medium shadow-md transition"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
