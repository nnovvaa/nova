
import {useEffect,useState} from 'react';

export default function Home(){
 const [products,setProducts]=useState([]);
 useEffect(()=>{
  fetch('http://localhost:4000/api/products')
   .then(r=>r.json()).then(setProducts);
 },[]);

 return (
  <main style={{padding:40}}>
   <h1>NOVA Marketplace</h1>
   {products.map(p=>(
    <div key={p.id} style={{border:'1px solid #ccc',margin:10,padding:10}}>
     <h3>{p.name}</h3>
     <p>{p.price} ₼</p>
     <button>Səbətə əlavə et</button>
    </div>
   ))}
  </main>
 );
}
