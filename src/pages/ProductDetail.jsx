
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const { add } = useCart();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(r => r.json())
      .then(setP);
  }, [id]);

  if (!p) return <p>Loading...</p>;

  return (
    <div className="card">
      <img src={p.thumbnail} />
      <h2>{p.title}</h2>
      <p>{p.description}</p>
      <p>${p.price}</p>
      <button onClick={() => add(p)}>Add to Cart</button>
    </div>
  );
}
