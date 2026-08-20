const dishes = [
  {
    id: 1, 
    name: "Adobo",
    category: "linner",
    estimatedCost: 189.00,
    ingredientsCount: 8

  },
  {
    id: 2,
    name: "Champorado",
    category: "breakfast",
    estimatedCost: 189.00,
    ingredientsCount: 5
  },
  {
    id: 3,
    name: "Bistek Tagalog",
    category: "linner",
    estimatedCost: 189.00,
    ingredientsCount: 6
  },
  {
    id: 4,
    name: "Pancit Canton",
    category: "instant",
    estimatedCost: 189.00,
    ingredientsCount: 1
  }
];

const dishList = dish.map((dishes) => {
  return `
    <div class="dish">
      <img src="assets/${dishes.name.toLowerCase()}.png" alt="${dishes.name}">
      <p>${dishes.name}</p>
      <p>Category: ${dishes.category}</p>
      <p>Approximate price: ₱${dishes.estimatedCost.toFixed(2)}</p>
    </div> 
  `;
});

const dishlistContainer = document.getElementById('dish-list');
dishlistContainer.innerHTML = dishList.join('');
