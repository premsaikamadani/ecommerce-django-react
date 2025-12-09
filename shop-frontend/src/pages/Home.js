import React, {useEffect, useState} from 'react';
import api from '../api';
export default function Home(){
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  useEffect(()=>{
    const params = { page, search };
    api.get('products/', { params }).then(res => {
      setProducts(res.data.results || []);
    }).catch(()=>{ setProducts([]); });
  }, [page, search]);
  return (<div style={{padding:20}}>
    <h2>Products</h2>
    <input placeholder="search" value={search} onChange={e=>setSearch(e.target.value)} />
    <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:12}}>
      {products.map(p => <div key={p.id} style={{border:'1px solid #ddd',padding:12}}><h4>{p.title}</h4><p>₹{p.price}</p></div>)}
    </div>
  </div>)
}
