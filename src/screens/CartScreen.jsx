import React, { useEffect, useState } from 'react';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import CartItem from '../components/CartItem';

export default function CartScreen() {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);

  const fetchCart = () => {
    if (!user) return;
    API.get(`/cart/${user.id}`)
      .then(res => setCart(res.data))
      .catch(err => console.error(err));
  };

  useEffect(fetchCart, [user]);

  const deleteItem = (cart_id) => {
    API.delete(`/cart/${cart_id}`)
      .then(() => fetchCart())
      .catch(err => console.error(err));
  };

  const placeOrder = () => {
    API.post('/orders/place', { buyer_id: user.id })
      .then(() => {
        alert('Order placed!');
        fetchCart();
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Your Cart</h1>
      {cart.map(item => <CartItem key={item.cart_id} item={item} onDelete={deleteItem} />)}
      {cart.length > 0 && <button onClick={placeOrder}>Place Order</button>}
    </div>
  );
}
