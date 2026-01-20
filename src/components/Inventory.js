import { useState, useEffect } from "react";
import API from "../api";

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });

  const loadItems = async () => {
    const res = await API.get("/items");
    setItems(res.data);
  };

  const addItem = async () => {
    await API.post("/items", form);
    setForm({ name:"", quantity:"", price:"" });
    loadItems();
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);
    loadItems();
  };

  useEffect(() => { loadItems(); }, []);

  return (
    <div>
      <h2>Inventory</h2>
      <input placeholder="Name" onChange={e=>setForm({...form, name:e.target.value})}/>
      <input placeholder="Qty" type="number" onChange={e=>setForm({...form, quantity:e.target.value})}/>
      <input placeholder="Price" type="number" onChange={e=>setForm({...form, price:e.target.value})}/>
      <button onClick={addItem}>Add</button>

      {items.map(i => (
        <div key={i._id}>
          {i.name} — {i.quantity} pcs — ${i.price}
          <button onClick={() => deleteItem(i._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}