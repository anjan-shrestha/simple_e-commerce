
import { createContext, useContext, useEffect, useState } from 'react';
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem('cart') || '[]')
  );

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const add = (p) => {
    setCart(c => {
      const found = c.find(item => item.id === p.id);
      return found
        ? c.map(item => item.id === p.id ? { ...item, qty: i.qty + 1 } : i)
        : [...c, { ...p, qty: 1 }];
    });
  };

  const remove = (id) => setCart(c => c.filter(item => item.id !== id));
  const update = (id, qty) =>
    setCart(c => c.map(item => item.id === id ? { ...item, qty } : i));

  return (
    <CartContext.Provider value={{ cart, add, remove, update }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
