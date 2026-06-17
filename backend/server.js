const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: "First Item" }
];

// 1. READ (GET): Send all items
app.get('/api/items', (req, res) => {
  res.json(items);
});

// 2. CREATE (POST): Add a new item
app.post('/api/items', (req, res) => {
  const newItem = { 
    id: Date.now(), // Generate a simple unique ID
    name: req.body.name 
  };
  items.push(newItem);
  res.json(newItem);
});

// 3. UPDATE (PUT): Change an existing item
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  
  if (item) {
    item.name = req.body.name;
    res.json(item);
  } else {
    res.status(404).json({ error: "Item not found" });
  }
});

// 4. DELETE (DELETE): Remove an item
app.delete('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  items = items.filter(i => i.id !== id);
  res.json({ message: "Item deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});