import React, { useEffect, useState } from "react";
import API from "../api";
import { useAuth } from "../context/AuthContext";
import BookCard from "../components/BookCard";

export default function HomeScreen() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: null, title: "", description: "", price: "", stock: "", image_url: "" });
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || user.role !== "seller") return alert("Only seller can add/edit books");
    const payload = { ...form, seller_id: user.id, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editing) {
        await API.put(`/books/${form.id}`, payload);
        alert("Book updated!");
      } else {
        await API.post("/books", payload);
        alert("Book added!");
      }
      setForm({ id: null, title: "", description: "", price: "", stock: "", image_url: "" });
      setEditing(false);
      fetchBooks();
    } catch (err) {
      console.error(err);
      alert("Error saving book");
    }
  };

  const handleEdit = (book) => setForm({ ...book }) || setEditing(true);
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await API.delete(`/books/${id}`);
    fetchBooks();
  };

  return (
    <div className="space-y-8">
      {/* Seller Add/Edit Book Form */}
      {user?.role === "seller" && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-lg space-y-4 animate-fadeIn"
        >
          <h2 className="text-2xl font-bold">{editing ? "Edit Book" : "Add New Book"}</h2>
          <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} className="w-full p-3 border rounded-xl" required />
          <input type="text" name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full p-3 border rounded-xl" />
          <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} className="w-full p-3 border rounded-xl" required />
          <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} className="w-full p-3 border rounded-xl" />
          <input type="text" name="image_url" placeholder="Image URL" value={form.image_url} onChange={handleChange} className="w-full p-3 border rounded-xl" />
          <button type="submit" className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition">{editing ? "Update Book" : "Add Book"}</button>
        </form>
      )}

      {/* Book List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isSeller={user?.role === "seller"}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
