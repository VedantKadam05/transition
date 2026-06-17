import { useState, useEffect } from 'react';

function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editId, setEditId] = useState(null); // Tracks if we are editing an item

  // READ: Fetch data on load
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = () => {
    fetch('https://transition-tese.onrender.com/api/items')
      .then(res => res.json())
      .then(data => setItems(data));
  };

  // CREATE & UPDATE: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue) return;

    if (editId) {
      // Update existing item
      fetch(`https://transition-tese.onrender.com/api/items/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: inputValue })
      }).then(() => {
        fetchItems(); // Refresh list
        setEditId(null);
        setInputValue('');
      });
    } else {
      // Create new item
      fetch('https://transition-tese.onrender.com/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: inputValue })
      }).then(() => {
        fetchItems(); // Refresh list
        setInputValue('');
      });
    }
  };

  // Setup Edit Mode
  const handleEdit = (item) => {
    setEditId(item.id);
    setInputValue(item.name);
  };

  // DELETE: Remove an item
  const handleDelete = (id) => {
    fetch(`https://transition-tese.onrender.com/api/items/${id}`, {
      method: 'DELETE',
    }).then(() => {
      fetchItems(); // Refresh list
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h1>My CRUD App</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Enter item name"
          style={{ padding: '5px', marginRight: '5px' }}
        />
        <button type="submit">
          {editId ? "Update Item" : "Add Item"}
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map((item) => (
          <li key={item.id} style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <span>{item.name}</span>
            <div>
              <button onClick={() => handleEdit(item)} style={{ marginRight: '5px' }}>Edit</button>
              <button onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;