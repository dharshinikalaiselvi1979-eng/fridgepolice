import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FoodList from './components/FoodList';
import AddFood from './components/AddFood';
import './App.css';

function App() {
  const [foods, setFoods] = useState([]);
  const [currentUser, setCurrentUser] = useState('A');

  const fetchFoods = async () => {
    const res = await axios.get('/foods');
    setFoods(res.data);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  return (
    <div className="App">
      <h1>FridgePolice</h1>
      <div>
        <label>Current User: </label>
        <select value={currentUser} onChange={(e) => setCurrentUser(e.target.value)}>
          <option value="A">A</option>
          <option value="B">B</option>
          <option value="C">C</option>
        </select>
      </div>
      <AddFood onAdd={fetchFoods} />
      <FoodList foods={foods} currentUser={currentUser} onUpdate={fetchFoods} />
    </div>
  );
}

export default App;