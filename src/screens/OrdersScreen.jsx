import React, { useEffect, useState } from 'react';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    axios.get("http://localhost:4000/api/orders", { params: { user_id, role } })
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Orders fetch error:", err);
        setError('Failed to load orders.');
        setLoading(false);
      });
  }, [user]);

  if (!user) {
    return (
      <div style={{ padding: '1rem' }}>
        ⚠️ Please login to view orders.
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ padding: '1rem' }}>
        ⏳ Loading orders...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '1rem', color: 'red' }}>
        {error}
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(o => (
          <div
            key={o.id}
            style={{
              border: '1px solid #ccc',
              marginBottom: '1rem',
              padding: '0.5rem',
              borderRadius: '8px',
            }}
          >
            <p><strong>Book:</strong> {o.title}</p>
            <p>
              {user.role === 'buyer'
                ? `Seller: ${o.seller_name}`
                : `Buyer: ${o.buyer_name}`}
            </p>
            <p>Quantity: {o.quantity}</p>
            <p>Total: ${o.total_price}</p>
            <p>Status: {o.status}</p>
          </div>
        ))
      )}
    </div>
  );
}
