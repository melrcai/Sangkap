const dishes = [
  {
    id: "dish-1",
    name: "Chicken Adobo",
    image: "chicken-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Chicken",
    estimatedCost: 189,
    ingredientsCount: 8
  },
  {
    id: "dish-2",
    name: "Pork Adobo",
    image: "pork-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Pork",
    estimatedCost: 189,
    ingredientsCount: 8
  },
  {
    id: "dish-3",
    name: "Champorado",
    image: "champorado.png",
    category: "Almusal",
    subCategory: "Rice porridge",
    estimatedCost: 189,
    ingredientsCount: 5
  },
  {
    id: "dish-4",
    name: "Chicksilog",
    image: "chicksilog.png",
    category: "Almusal",
    subCategory: "Silog",
    estimatedCost: 189,
    ingredientsCount: 6
  },
  {
    id: "dish-5",
    name: "Bistek Tagalog",
    image: "bistek-tagalog.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Beef",
    estimatedCost: 189,
    ingredientsCount: 6
  },
  {
    id: "dish-6",
    name: "Kopiko Blanca",
    image: "blanca.png",
    category: "Almusal",
    subCategory: "Drinks",
    estimatedCost: 189,
    ingredientsCount: 1
  },
  {
    id: "dish-7",
    name: "Pancit Canton",
    image: "pancit-canton.png",
    category: "Instant Meals",
    subCategory: "Noodles",
    estimatedCost: 189,
    ingredientsCount: 1
  },
  {
    id: "dish-8",
    name: "Century Tuna",
    image: "century.png",
    category: "Instant Meals",
    subCategory: "Canned food",
    estimatedCost: 189,
    ingredientsCount: 1
  }
];

const dishListContainer = document.getElementById('dish-list');

const homeToggle = document.getElementById('home-toggle');
const breakFastToggle = document.getElementById('breakfast-toggle');
const lunchToggle = document.getElementById('lunch-toggle');
const instantToggle = document.getElementById('instant-toggle');
const cartToggle = document.getElementById('cart-toggle');

function renderDishes(dish) {
    return `
      <div class="dish" id="${dish.id}">
        <img src="assets/${dish.image}" alt="${dish.name}">
        <p>${dish.name}</p>
        <p>Category: ${dish.category}</p>
        <p>Sub-category: ${dish.subCategory}</p>
        <p>Approximate price: ₱${dish.estimatedCost.toFixed(2)}</p>
        <p>Number of ingredients: ${dish.ingredientsCount}</p>
      </div> 
    `;
}

const dishList = dishes.map((dish) => {
  return renderDishes(dish);
});
  dishListContainer.innerHTML = dishList.join('');

function filterDishes(category) {
  const categoryDish = dishes.filter(currentDish => currentDish.category === category);
  dishListContainer.innerHTML = categoryDish.map((dish) => {
  return renderDishes(dish);
  }).join('');
}

homeToggle.addEventListener("click", () => {
  dishListContainer.innerHTML = dishList.join('');
});

breakFastToggle.addEventListener("click", () => {
  filterDishes("Almusal");
});

lunchToggle.addEventListener("click", () => {
  filterDishes("Hapunan at Tanghalian");
})

instantToggle.addEventListener("click", () => {
  filterDishes("Instant Meals");
})

cartToggle.addEventListener("click", () => {
  dishListContainer.innerHTML = `
    <h2>Cart for added dishes</h2> 
  `;
});