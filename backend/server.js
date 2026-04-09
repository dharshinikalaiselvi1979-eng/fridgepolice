const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

let foods = [
  {
    id: uuidv4(),
    name: 'Pizza',
    quantity: 1,
    available: 0.25,
    owner: 'A',
    requests: []
  },
  {
    id: uuidv4(),
    name: 'Ketchup',
    quantity: 1,
    available: 1,
    owner: 'B',
    requests: []
  }
];

const users = ['A', 'B', 'C'];

// Get all foods
app.get('/foods', (req, res) => {
  res.json(foods);
});

// Add food
app.post('/foods', (req, res) => {
  const { name, quantity, owner } = req.body;
  if (!users.includes(owner)) return res.status(400).json({ error: 'Invalid owner' });
  const food = {
    id: uuidv4(),
    name,
    quantity: parseFloat(quantity),
    available: parseFloat(quantity),
    owner,
    requests: []
  };
  foods.push(food);
  res.json(food);
});

// Request portion
app.post('/foods/:id/request', (req, res) => {
  const { id } = req.params;
  const { user, portion } = req.body;
  const food = foods.find(f => f.id === id);
  if (!food) return res.status(404).json({ error: 'Food not found' });
  if (!users.includes(user)) return res.status(400).json({ error: 'Invalid user' });
  if (parseFloat(portion) > food.available) return res.status(400).json({ error: 'Not enough available' });
  const request = {
    id: uuidv4(),
    user,
    portion: parseFloat(portion),
    status: 'pending',
    timestamp: Date.now()
  };
  food.requests.push(request);
  res.json(request);
});

// Approve request
app.post('/foods/:id/approve/:reqId', (req, res) => {
  const { id, reqId } = req.params;
  const food = foods.find(f => f.id === id);
  if (!food) return res.status(404).json({ error: 'Food not found' });
  const request = food.requests.find(r => r.id === reqId);
  if (!request) return res.status(404).json({ error: 'Request not found' });
  if (request.status !== 'pending') return res.status(400).json({ error: 'Request not pending' });
  if (food.available < request.portion) return res.status(400).json({ error: 'Not enough available now' });
  food.available -= request.portion;
  request.status = 'approved';
  res.json(request);
});

// Consume approved portion
app.post('/foods/:id/consume/:reqId', (req, res) => {
  const { id, reqId } = req.params;
  const food = foods.find(f => f.id === id);
  if (!food) return res.status(404).json({ error: 'Food not found' });
  const request = food.requests.find(r => r.id === reqId);
  if (!request) return res.status(404).json({ error: 'Request not found' });
  if (request.status !== 'approved') return res.status(400).json({ error: 'Request not approved' });
  request.status = 'consumed';
  res.json(request);
});

// Correct quantity (scenario 4)
app.post('/foods/:id/correct', (req, res) => {
  const { id } = req.params;
  const { newQuantity } = req.body;
  const food = foods.find(f => f.id === id);
  if (!food) return res.status(404).json({ error: 'Food not found' });
  food.available = parseFloat(newQuantity);
  food.quantity = parseFloat(newQuantity);
  // Optionally, cancel pending requests if now insufficient
  food.requests = food.requests.filter(r => r.status !== 'pending' || r.portion <= food.available);
  res.json(food);
});

// Mark spoiled (scenario 2)
app.post('/foods/:id/spoil/:reqId', (req, res) => {
  const { id, reqId } = req.params;
  const food = foods.find(f => f.id === id);
  if (!food) return res.status(404).json({ error: 'Food not found' });
  const request = food.requests.find(r => r.id === reqId);
  if (!request) return res.status(404).json({ error: 'Request not found' });
  if (request.status !== 'approved') return res.status(400).json({ error: 'Request not approved' });
  request.status = 'spoiled';
  // Restore available? No, since spoiled, it's gone, but for fairness, perhaps not restore.
  // But scenario says "the food spoils and gets thrown away", so the portion is lost, available stays reduced.
  res.json(request);
});

app.listen(3001, () => console.log('Server running on port 3001'));