import React from 'react';
import FoodItem from './FoodItem';

function FoodList({ foods, currentUser, onUpdate }) {
  return (
    <div>
      <h2>Food Items</h2>
      {foods.map(food => (
        <FoodItem key={food.id} food={food} currentUser={currentUser} onUpdate={onUpdate} />
      ))}
    </div>
  );
}

export default FoodList;