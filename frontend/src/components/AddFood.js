import React, { useState } from 'react';
import axios from 'axios';

function AddFood({ onAdd }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [owner, setOwner] = useState('A');

  const addFood = async () => {
    await axios.post('/foods', { name, quantity, owner });
    setName('');
    setQuantity(1);
    onAdd();
  };

  return (
    <div>
      <h2>Add Food</h2>
      <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" step="0.01" value={quantity} onChange={(e) => setQuantity(parseFloat(e.target.value))} />
      <select value={owner} onChange={(e) => setOwner(e.target.value)}>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
      </select>
      <button onClick={addFood}>Add</button>
    </div>
  );
}

export default AddFood;