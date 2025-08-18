import React, { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "./products";

export default function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")||"[]"));
  useEffect(()=>localStorage.setItem("cart", JSON.stringify(cart)),[cart]);

  const add = (p)=>setCart((c)=>{
    const i = c.findIndex(x=>x.id===p.id);
    if(i>-1){ const cc=[...c]; cc[i].qty+=1; return cc; }
    return [...c, {...p, qty:1}];
  });
  const remove = (id)=>setCart(c=>c.filter(x=>x.id!==id));
  const inc = (id)=>setCart(c=>c.map(x=>x.id===id?{...x, qty:x.qty+1}:x));
  const dec = (id)=>setCart(c=>c.map(x=>x.id===id?{...x, qty:Math.max(1,x.qty-1)}:x));
  const total = useMemo(()=>cart.reduce((s,i)=>s+i.price*i.qty,0),[cart]);

  return (
    <div className="page">
      <header><h1>🛍️ CLOSET SOCIAL </h1></header>
      <main className="grid">
        <section className="products">
          {PRODUCTS.map(p=>(
            <article key={p.id} className="card">
              <img src={p.image} alt={p.title}/>
              <h3>{p.title}</h3>
              <p>₹{p.price.toFixed(2)}</p>
              <button onClick={()=>add(p)}>Add to Cart</button>
            </article>
          ))}
        </section>
        <aside className="cart">
          <h2>🛒 Cart</h2>
          {cart.length===0? <p>No items yet.</p> : cart.map(i=>(
            <div key={i.id} className="row">
              <span>{i.title}</span>
              <div className="qty">
                <button onClick={()=>dec(i.id)}>-</button>
                <span>{i.qty}</span>
                <button onClick={()=>inc(i.id)}>+</button>
              </div>
              <span>₹{(i.price*i.qty).toFixed(2)}</span>
              <button className="danger" onClick={()=>remove(i.id)}>✕</button>
            </div>
          ))}
          <hr/>
          <h3>Total: ₹{total.toFixed(2)}</h3>
          <button disabled={cart.length===0} onClick={()=>alert(" Yeah Order placed! ")}>Checkout</button>
        </aside>
      </main>
    </div>
  );
}
