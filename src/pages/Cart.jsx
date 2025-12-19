
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, remove, update } = useCart();
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = subtotal * 0.1;

  if (!cart.length) return <p>Cart is empty</p>;

  return (
    <div>
      {cart.map(i => (
        <div className="card" key={i.id}>
          <h4>{i.title}</h4>
          <p>${i.price}</p>
          <input type="number" value={i.qty} min="1"
            onChange={e => update(i.id, +e.target.value)} />
          <button onClick={() => remove(i.id)}>Remove</button>
        </div>
      ))}
      <h3>Subtotal: ${subtotal}</h3>
      <h3>Tax: ${tax}</h3>
      <h2>Total: ${subtotal + tax}</h2>
    </div>
  );
}
