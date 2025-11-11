import React from 'react';

export default function CartItem({ item, onDelete }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', border: '1px solid #ccc', padding: '0.5rem', borderRadius: '8px' }}>
      <div>
        <h4>{item.title}</h4>
        <p>Quantity: {item.quantity}</p>
        <p>Price: ${item.price}</p>
      </div>
      <button onClick={() => onDelete(item.cart_id)}>Remove</button>
    </div>
  );
}
