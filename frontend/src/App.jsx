import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', quantity: '', category: 'Groceries', lowStockLimit: 5 });
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch('http://localhost:5000/api/products');
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ name: '', price: '', quantity: '', category: 'Groceries', lowStockLimit: 5 });
    fetchProducts();
  };

  // EDIT - Fill form
  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price, quantity: p.quantity, category: p.category, lowStockLimit: p.lowStockLimit });
    setEditingId(p._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // UPDATE - Save edited
  const handleUpdate = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5000/api/products/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setEditingId(null);
    setForm({ name: '', price: '', quantity: '', category: 'Groceries', lowStockLimit: 5 });
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
    fetchProducts();
  };

  const lowStock = products.filter(p => p.quantity <= p.lowStockLimit);
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <header>
        <h1>📦StockWise</h1>
        <p>Smart Inventory for Small Shops</p>
      </header>

      {lowStock.length > 0 && (
        <div className="alert">
          ⚠️ Low Stock Alert: {lowStock.map(p => p.name).join(', ')} - Please Reorder!
        </div>
      )}

      <div className="stats">
        <div className="card">Total Products<br/><b>{products.length}</b></div>
        <div className="card">Low Stock<br/><b>{lowStock.length}</b></div>
        <div className="card">Total Stock Value<br/><b>₹{products.reduce((sum, p) => sum + p.price * p.quantity, 0)}</b></div>
      </div>

      <form onSubmit={editingId ? handleUpdate : handleAdd} className="form">
        <input placeholder="Product Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
        <input type="number" placeholder="Price ₹" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} required />
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          <option>Groceries</option><option>Dairy</option><option>Snacks</option><option>Beverages</option><option>Household</option><option>Others</option>
        </select>
        <button type="submit">{editingId ? '✅ Update Product' : '+ Add Product'}</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', price: '', quantity: '', category: 'Groceries', lowStockLimit: 5 }); }}>Cancel</button>}
      </form>

      <input className="search" placeholder="🔍 Search Product..." value={search} onChange={e => setSearch(e.target.value)} />

      <div className="grid">
        {filtered.map(p => (
          <div key={p._id} className={`product-card ${p.quantity <= p.lowStockLimit ? 'low' : ''}`}>
            <h3>{p.name}</h3>
            <p>Category: {p.category}</p>
            <p>Price: ₹{p.price} | Qty: {p.quantity}</p>
            {p.quantity <= p.lowStockLimit && <span className="badge">LOW STOCK</span>}
            <button className="edit" onClick={() => handleEdit(p)}>Edit</button>
            <button className="delete" onClick={() => handleDelete(p._id)}>Delete</button>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="empty">No products yet. Add your first product above!</p>}
    </div>
  );
}

export default App;