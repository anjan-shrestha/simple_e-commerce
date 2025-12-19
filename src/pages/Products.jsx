
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Products() {
  const [q, setQ] = useState('');
  const [products, setProducts] = useState([]);
  console.log("🚀 ~ Products ~ products:", products)

useEffect(() => {
    fetch(`https://dummyjson.com/products/search?q=${q}`)
      .then(r => r.json())
      .then(d => setProducts(d.products || []));
  }, [q]);

  return (
    <>
      <input placeholder="Search products..." value={q} onChange={e => setQ(e.target.value)} />
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p.id}>
            <img src={p.thumbnail} />
            <h4>{p.title}</h4>
            <p>${p.price}</p>
            <Link to={`/product/${p.id}`}>View</Link>
          </div>
        ))}
        {!products.length && <p>No products found</p>}
      </div>
    </>
  );
}
