import React, { useState } from 'react';
import axios from 'axios';

function FoodItem({ food, currentUser, onUpdate }) {
  const [portion, setPortion] = useState(0.25);
  const [newQuantity, setNewQuantity] = useState(food.available);

  const requestPortion = async () => {
    try {
      await axios.post(`/foods/${food.id}/request`, { user: currentUser, portion });
      onUpdate();
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  const approveRequest = async (reqId) => {
    try {
      await axios.post(`/foods/${food.id}/approve/${reqId}`);
      onUpdate();
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  const consumePortion = async (reqId) => {
    try {
      await axios.post(`/foods/${food.id}/consume/${reqId}`);
      onUpdate();
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  const correctQuantity = async () => {
    try {
      await axios.post(`/foods/${food.id}/correct`, { newQuantity });
      onUpdate();
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  const spoilPortion = async (reqId) => {
    try {
      await axios.post(`/foods/${food.id}/spoil/${reqId}`);
      onUpdate();
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
      <h3>{food.name} (ID: {food.id.slice(0,8)}...)</h3>
      <p>Owner: {food.owner}</p>
      <p>Available: {food.available} / {food.quantity}</p>
      {currentUser !== food.owner && (
        <div>
          <input type="number" step="0.01" value={portion} onChange={(e) => setPortion(parseFloat(e.target.value))} />
          <button onClick={requestPortion}>Request Portion</button>
        </div>
      )}
      {currentUser === food.owner && (
        <div>
          <h4>Requests:</h4>
          {food.requests.filter(r => r.status === 'pending').map(req => (
            <div key={req.id}>
              {req.user} requests {req.portion} - <button onClick={() => approveRequest(req.id)}>Approve</button>
            </div>
          ))}
          <h4>Approved:</h4>
          {food.requests.filter(r => r.status === 'approved').map(req => (
            <div key={req.id}>
              {req.user} approved {req.portion} - <button onClick={() => consumePortion(req.id)}>Consumed</button> | <button onClick={() => spoilPortion(req.id)}>Spoiled</button>
            </div>
          ))}
          <h4>Correct Inventory:</h4>
          <input type="number" step="0.01" value={newQuantity} onChange={(e) => setNewQuantity(parseFloat(e.target.value))} />
          <button onClick={correctQuantity}>Correct</button>
        </div>
      )}
      <div>
        <h4>All Requests:</h4>
        {food.requests.map(req => (
          <div key={req.id}>
            {req.user}: {req.portion} - {req.status}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FoodItem;