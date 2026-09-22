const dishes = [
  {
    id: "dish-1",
    name: "Chicken Adobo",
    image: "chicken-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Chicken",
    ingredientsCount: 8,
    ingredients: [
    { name: "Chicken Breast", cost: 120, amount: "500g" },
    { name: "Soy sauce", cost: 15, amount: "1/4 cup" },
    { name: "Vinegar", cost: 15, amount: "1/4 cup" },
    { name: "Garlic", cost: 10, amount: "1 head" },
    { name: "Bay leaves", cost: 5, amount: "3 pcs" },
    { name: "Black peppercorns", cost: 5, amount: "1 tsp" },
    { name: "Cooking oil", cost: 10, amount: "1 tbsp" },
    { name: "Water", cost: 0, amount: "1/2 cup" }
  ]
  },
  {
    id: "dish-2",
    name: "Pork Adobo",
    image: "pork-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Pork",
    ingredientsCount: 8,
    ingredients: [
    { name: "Pork Belly", cost: 120, amount: "500g" },
    { name: "Soy sauce", cost: 15, amount: "1/4 cup" },
    { name: "Vinegar", cost: 15, amount: "1/4 cup" },
    { name: "Garlic", cost: 10, amount: "1 head" },
    { name: "Bay leaves", cost: 5, amount: "3 pcs" },
    { name: "Black peppercorns", cost: 5, amount: "1 tsp" },
    { name: "Cooking oil", cost: 10, amount: "1 tbsp" },
    { name: "Water", cost: 0, amount: "1/2 cup" }
  ]
  },
  {
    id: "dish-3",
    name: "Champorado",
    image: "champorado.png",
    category: "Almusal",
    subCategory: "Rice Porridge",
    ingredientsCount: 5,
    ingredients: [
    { name: "Glutinous Rice", cost: 50, amount: "1 cup" },
    { name: "Cocoa Powder", cost: 30, amount: "1/4 cup" },
    { name: "Brown Sugar", cost: 20, amount: "1/4 cup" },
    { name: "Evaporated Milk", cost: 25, amount: "1/2 cup" },
  ],
  },
  {
    id: "dish-4",
    name: "Chicksilog",
    image: "chicksilog.png",
    category: "Almusal",
    subCategory: "Silog",
    ingredientsCount: 6,
    ingredients: [
    { name: "Chicken", cost: 120, amount: "200g" },
    { name: "Left over rice", cost: 0, amount: "1 cup" },
    { name: "Garlic", cost: 10, amount: "1 clove" },
    { name: "Egg", cost: 15, amount: "1 pc" },
  ],
  },
  {
    id: "dish-5",
    name: "Bistek Tagalog",
    image: "bistek-tagalog.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Beef",
    ingredientsCount: 6,
    ingredients: [
    { name: "Beef", cost: 120, amount: "200g" },
    { name: "Soy sauce", cost: 15, amount: "1/4 cup" },
    { name: "Calamansi", cost: 10, amount: "2 pcs" },
    { name: "White Onion", cost: 10, amount: "1 pc" },
    { name: "Garlic", cost: 10, amount: "1 clove" },
    { name: "Cooking oil", cost: 10, amount: "1 tbsp" },
    { name: "Water", cost: 0, amount: "1/2 cup" },
    { name: "Oyster sauce", cost: 15, amount: "1/2 cup" }
  ],
  },
  {
    id: "dish-6",
    name: "Kopiko Blanca",
    image: "blanca.png",
    category: "Almusal",
    subCategory: "Drinks",
    ingredientsCount: 1,
    ingredients: [
    { name: "Kopiko Blanca Twin Pack", cost: 16, amount: "1 packet" }
  ]
  },
  {
    id: "dish-7",
    name: "Pancit Canton",
    image: "pancit-canton.png",
    category: "Instant Meals",
    subCategory: "Noodles",
    ingredientsCount: 1,
    ingredients: [
    { name: "Pancit Canton", cost: 17, amount: "1 packet" }
  ]
  },
  {
    id: "dish-8",
    name: "Century Tuna",
    image: "century.png",
    category: "Instant Meals",
    subCategory: "Canned",
    ingredientsCount: 1,
    ingredients: [
    { name: "Century Tuna", cost: 43, amount: "1 can" }
  ]
  }
];

const dishListContainer = document.getElementById('dish-list');

const homeToggle = document.getElementById('home-toggle');
const breakFastToggle = document.getElementById('breakfast-toggle');
const lunchToggle = document.getElementById('lunch-toggle');
const instantToggle = document.getElementById('instant-toggle');
const cartToggle = document.getElementById('cart-toggle');

const breakfastDropdown = document.getElementById('breakfast-dropdown');

// Sub-Categories - Almusal
const silogToggle = document.getElementById('silog-toggle');
const ricePorridgeToggle = document.getElementById('rice-porridge-toggle');
const drinksToggle = document.getElementById('drinks-toggle');

// Sub-Categories - Hapunan at Tanghalian  
const porkToggle = document.getElementById('pork-toggle');
const beefToggle = document.getElementById('beef-toggle');
const chickenToggle = document.getElementById('chicken-toggle');
const fishToggle = document.getElementById('fish-toggle');
const vegetablesToggle = document.getElementById('vegetables-toggle');
const soupsToggle = document.getElementById('soups-toggle');

// Sub-Categories - Instant Meals
const noodlesToggle = document.getElementById('noodles-toggle');
const cannedToggle = document.getElementById('canned-food-toggle');

const cart = [];
let isCartVisible = false;

function getDishCost(dish) {
  return dish.ingredients.reduce((total, ingredient) => total + ingredient.cost, 0);
}

function renderDishes(dish, showAddButton = true) {
    const cartItem = cart.find(item => item.id === dish.id);
    const quantity = dish.quantity || (cartItem ? cartItem.quantity : 0);

    return `
      <div class="dish" id="${dish.id}">
        <div class="dish-image-container">
          <img src="assets/${dish.image}" alt="${dish.name}">
          ${showAddButton ? `<div class="add-to-cart-container">
            <svg data-dish-id="${dish.id}" class="add-to-cart" viewBox="0 0 24 24">
              <path d="M0 0h24v24H0z" fill="none" />
              <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M12 20v-8m0 0V4m0 8h8m-8 0H4" />
            </svg>
          </div>` : ''}
        </div>
        <p>${dish.name}</p>
        <p>Approximate price: ₱${getDishCost(dish).toFixed(2)}</p>
        <p>Number of ingredients: ${dish.ingredientsCount}</p>
        <p class="dish-quantity">${quantity > 0 ? `Quantity: ${quantity}` : ''}</p>
      </div> 
    `;
}

const dishList = dishes.map((dish) => {
  return renderDishes(dish);
});
  dishListContainer.innerHTML = dishList.join('');

function filterDishes(category) {
  //console.log("‼️filterDishes function was called with category:", category);
  isCartVisible = false;
  const categoryDish = dishes.filter(currentDish => currentDish.category === category);
  //console.table(categoryDish);
  
  dishListContainer.innerHTML = categoryDish.map((dish) => {
    return renderDishes(dish);
  }).join('');
}


function filterSubDishes(subCategory) {
  isCartVisible = false;
  const categoryDish = dishes.filter(currentDish => currentDish.subCategory === subCategory);
  if (categoryDish.length === 0) {
    dishListContainer.innerHTML = `<p>No dishes found for sub-category: ${subCategory}</p>`;
    return;
  }
  dishListContainer.innerHTML = categoryDish.map((dish) => {
  return renderDishes(dish);
  }).join('');
}

homeToggle.addEventListener("click", () => {
  isCartVisible = false;
  dishListContainer.innerHTML = dishList.join('');
});

// ! 1. Main Category Listener - Almusal
breakFastToggle.addEventListener("click", () => {
  filterDishes("Almusal");
});

// * 2. Sub-Category Listeners  
silogToggle.addEventListener("click", () => { 
  //console.log("‼️ Silog button clicked!");
  filterSubDishes("Silog");
});

ricePorridgeToggle.addEventListener("click", () => {
  filterSubDishes("Rice Porridge");
});

drinksToggle.addEventListener("click", () => { 
  filterSubDishes("Drinks");
});

// ! 1. Main Category Listener - Hapunan at Tanghalian
lunchToggle.addEventListener("click", () => {
  filterDishes("Hapunan at Tanghalian");
})

// * 2. Sub-Category Listeners  
porkToggle.addEventListener("click", ()=> {
  filterSubDishes("Pork")
});

beefToggle.addEventListener("click", ()=> {
  filterSubDishes("Beef")
});

chickenToggle.addEventListener("click", ()=> {
  filterSubDishes("Chicken")
});

fishToggle.addEventListener("click", ()=> {
  filterSubDishes("Fish")
});

vegetablesToggle.addEventListener("click", ()=> {
  filterSubDishes("Vegetables")
});

soupsToggle.addEventListener("click", ()=> {
  filterSubDishes("Soups")
});

// ! 1. Main Category Listener - Instant Meals 
instantToggle.addEventListener("click", () => {
  filterDishes("Instant Meals");
})

// * 2. Sub-Category Listeners  
noodlesToggle.addEventListener("click", () => {
  filterSubDishes("Noodles");
});

cannedToggle.addEventListener("click", () => {
  filterSubDishes("Canned");
});

// Add to Cart
dishListContainer.addEventListener("click", (event) => {
  const addButton = event.target.closest('.add-to-cart');

  if (!addButton) {
    return;
  }

  const selectedDish = dishes.find(dish => dish.id === addButton.dataset.dishId);


  if (selectedDish) {
    let cartItem = cart.find(item => item.id === selectedDish.id);

    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      cartItem = { ...selectedDish, quantity: 1 };
      cart.push(cartItem);
    }

    const dishCard = addButton.closest('.dish');
    const quantityElement = dishCard.querySelector('.dish-quantity');
    if (quantityElement) {
      quantityElement.textContent = `Quantity: ${cartItem.quantity}`;
    }

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartToggle.innerHTML = `
      Cart
      <svg aria-hidden="true"><use href="#icon-cart"></use></svg>
      (${totalItems})
    `;
  }
});

// Cart
cartToggle.addEventListener("click", () => {
  isCartVisible = true;
  if (cart.length === 0) {
    dishListContainer.innerHTML = `<p>Your cart is empty.</p>`;
    return;
  } else {
  const addedDishList = cart.map((item) => {
    return renderDishes(item, false);
  });
  dishListContainer.innerHTML = addedDishList.join('');
  }
});

// Options. Either to show the full ingredients or play the game 
dishListContainer.addEventListener("click", (event) => {
  if (!isCartVisible) {
    return;
  }
  const dishElement = event.target.closest('.dish');
  if (!dishElement) {
    return;
  }
  const selectedDish = dishes.find(dish => dish.id === dishElement.id);
  if (selectedDish) {
    dishListContainer.innerHTML = `
      <div class="dish-option">
        <button class="option-button" id="view-ingredients">View Ingredients</button>
        <button class="option-button" id="play-game">Play Game</button>
      </div>
    `;

  const viewIngredientsButton = document.getElementById('view-ingredients');
  const playGameButton = document.getElementById('play-game');

    viewIngredientsButton.addEventListener('click', () => {
      displayDishDetails(selectedDish);
    });

    playGameButton.addEventListener('click', () => {
      // Handle play game button click
      console.log("Play game clicked for:", selectedDish.name);
    });

    backToCart()
  }
});

function displayDishDetails(dish) {
  dishListContainer.innerHTML = `
    <div class="dish-details">
      <h2>${dish.name}</h2>
      <img src="assets/${dish.image}" alt="${dish.name}">
      <p>Estimated Total: ₱${getDishCost(dish).toFixed(2)}</p>

      <h3>Ingredients:</h3>
      <ul class="ingredients-list">
        ${dish.ingredients.map(ing => `
          <li>
            <span>${ing.name} (${ing.amount})</span> — 
            <strong>₱${ing.cost.toFixed(2)}</strong>
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  backToCart();
  backToDishList();
};

function getBackButtonsContainer() {
  let container = dishListContainer.querySelector('.back-buttons-container');
  if (!container) {
    container = document.createElement('div');
    container.classList.add('back-buttons-container');
    dishListContainer.appendChild(container);
  }
  return container;
}

function backToDishList() {
  const backButton = document.createElement('button');
  backButton.textContent = '← Back to Dish List';
  backButton.classList.add('back-button', 'secondary');
  backButton.addEventListener('click', () => {
    isCartVisible = false;
    dishListContainer.innerHTML = dishList.join('');
  });
  getBackButtonsContainer().appendChild(backButton);
};

function backToCart() {
  const backButton = document.createElement('button');
  backButton.textContent = '← Back to Cart';
  backButton.classList.add('back-button');

  backButton.addEventListener('click', () => {
    isCartVisible = true;
    const addedDishList = cart.map(item => renderDishes(item, false));
    dishListContainer.innerHTML = addedDishList.join('');
  });

  getBackButtonsContainer().appendChild(backButton);
}