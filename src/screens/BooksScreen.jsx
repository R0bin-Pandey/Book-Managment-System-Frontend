import React, { useEffect, useState } from "react";
import API from "../api";
import { useAuth } from "../context/AuthContext";

export default function BooksScreen() {
  const { user } = useAuth(); 
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: null, title: "", description: "", price: "", stock: "", image_url: "" });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || user.role !== "seller") return alert("Only seller can add/edit books");

    const payload = { ...form, seller_id: user.id, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editing) {
        await API.put(`/books/${form.id}`, payload);
        alert("Book updated");
      } else {
        await API.post("/books", payload);
        alert("Book added");
      }
      setForm({ id: null, title: "", description: "", price: "", stock: "", image_url: "" });
      setEditing(false);
      fetchBooks();
    } catch (err) {
      alert(err.response?.data?.error || "Error saving book");
    }
  };

  const handleEdit = (book) => {
    setForm(book);
    setEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/books/${id}`);
      alert("Book deleted");
      fetchBooks();
    } catch {
      alert("Error deleting book");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6 animate-pulse">📚 Books Management</h1>

      {/* Seller Form */}
      {user?.role === "seller" && (
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-gray-200"
        >
          <h2 className="text-xl font-semibold mb-4">{editing ? "✏️ Edit Book" : "➕ Add New Book"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} className="p-2 border rounded" required />
            <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} className="p-2 border rounded" required />
            <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} className="p-2 border rounded" />
            <input type="text" name="image_url" placeholder="Image URL" value={form.image_url} onChange={handleChange} className="p-2 border rounded" />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="p-2 border rounded col-span-2" />
          </div>
          <button type="submit" className="mt-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow hover:scale-105 transition">
            {editing ? "Update Book" : "Add Book"}
          </button>
        </form>
      )}

      {/* Book List */}
      {loading ? (
        <p>Loading books...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {books.map((b) => (
            <div
              key={b.id}
              className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition transform hover:scale-105"
            >
              <img src={b.image_url || "/default.png"} alt={b.title} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-bold">{b.title}</h3>
                <p className="text-sm text-gray-600">{b.description}</p>
                <p className="mt-2 font-semibold">₹{b.price}</p>
                <p className="text-xs text-gray-500">Stock: {b.stock}</p>
                <p className="text-xs text-gray-500">Seller: {b.seller_name}</p>
                {user?.role === "seller" && (
                  <div className="mt-3 flex gap-2">
                    <button onClick={() => handleEdit(b)} className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500">Edit</button>
                    <button onClick={() => handleDelete(b.id)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
