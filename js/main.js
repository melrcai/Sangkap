const dishes = [
  {
    id: "dish-1",
    name: "Chicken Adobo",
    image: "chicken-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Chicken",
    ingredientsCount: 8,
    ingredients: [
      {
        id: "adobo-chicken",
        name: "Chicken Breast",
        cost: 120,
        amount: "500g",
        required: true,
        substitutes: [
          { name: "Chicken Wings / Neck", cost: 75, amount: "500g" },
          { name: "Tokwa (Tofu - Tipid Hack)", cost: 35, amount: "400g" },
          { name: "Boiled Eggs (Egg Adobo)", cost: 40, amount: "4 pcs" }
        ]
      },
      {
        id: "adobo-soysauce",
        name: "Soy sauce",
        cost: 15,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "Soy sauce (Tingi Sachet)", cost: 6, amount: "1 sachet" }
        ]
      },
      {
        id: "adobo-vinegar",
        name: "Vinegar",
        cost: 15,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "Vinegar (Tingi Sachet)", cost: 6, amount: "1 sachet" }
        ]
      },
      {
        id: "adobo-garlic",
        name: "Garlic",
        cost: 10,
        amount: "1 head",
        required: true,
        substitutes: [
          { name: "Garlic (Tingi cloves)", cost: 4, amount: "3 cloves" },
          { name: "Garlic Powder (Sachet)", cost: 5, amount: "1 pack" }
        ]
      },
      {
        id: "adobo-bayleaves",
        name: "Bay leaves (Dahon ng Laura)",
        cost: 5,
        amount: "3 pcs",
        required: false,
        substitutes: []
      },
      {
        id: "adobo-pepper",
        name: "Black peppercorns",
        cost: 5,
        amount: "1 tsp",
        required: true,
        substitutes: [
          { name: "Ground Black Pepper (Sachet)", cost: 3, amount: "1 packet" }
        ]
      },
      {
        id: "adobo-oil",
        name: "Cooking oil",
        cost: 10,
        amount: "1 tbsp",
        required: true,
        substitutes: [
          { name: "Cooking oil (Tingi pouch)", cost: 5, amount: "1 pouch" }
        ]
      },
      {
        id: "adobo-water",
        name: "Water",
        cost: 0,
        amount: "1/2 cup",
        required: false,
        substitutes: []
      }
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
      {
        id: "porkadobo-meat",
        name: "Pork Belly",
        cost: 120,
        amount: "500g",
        required: true,
        substitutes: [
          { name: "Pork Kasim (Shoulder)", cost: 90, amount: "500g" },
          { name: "Tokwa (Adobong Tokwa)", cost: 35, amount: "400g" },
          { name: "Canned Luncheon Meat", cost: 50, amount: "1 can" }
        ]
      },
      {
        id: "porkadobo-soysauce",
        name: "Soy sauce",
        cost: 15,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "Soy sauce (Tingi Sachet)", cost: 6, amount: "1 sachet" }
        ]
      },
      {
        id: "porkadobo-vinegar",
        name: "Vinegar",
        cost: 15,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "Vinegar (Tingi Sachet)", cost: 6, amount: "1 sachet" }
        ]
      },
      {
        id: "porkadobo-garlic",
        name: "Garlic",
        cost: 10,
        amount: "1 head",
        required: true,
        substitutes: [
          { name: "Garlic (Tingi cloves)", cost: 4, amount: "3 cloves" }
        ]
      },
      {
        id: "porkadobo-bayleaves",
        name: "Bay leaves",
        cost: 5,
        amount: "3 pcs",
        required: false,
        substitutes: []
      },
      {
        id: "porkadobo-pepper",
        name: "Black peppercorns",
        cost: 5,
        amount: "1 tsp",
        required: false,
        substitutes: [
          { name: "Ground Black Pepper (Sachet)", cost: 3, amount: "1 packet" }
        ]
      },
      {
        id: "porkadobo-oil",
        name: "Cooking oil",
        cost: 10,
        amount: "1 tbsp",
        required: true,
        substitutes: [
          { name: "Cooking oil (Tingi pouch)", cost: 5, amount: "1 pouch" }
        ]
      },
      {
        id: "porkadobo-water",
        name: "Water",
        cost: 0,
        amount: "1/2 cup",
        required: false,
        substitutes: []
      }
    ]
  },
  {
    id: "dish-3",
    name: "Champorado",
    image: "champorado.png",
    category: "Almusal",
    subCategory: "Rice Porridge",
    ingredientsCount: 4,
    ingredients: [
      {
        id: "champ-rice",
        name: "Glutinous Rice (Malagkit)",
        cost: 50,
        amount: "1 cup",
        required: true,
        substitutes: [
          { name: "Regular Dinorado Rice", cost: 22, amount: "1 cup" },
          { name: "Rolled Oatmeal", cost: 25, amount: "1 cup" }
        ]
      },
      {
        id: "champ-cocoa",
        name: "Cocoa Powder",
        cost: 30,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "Tablea Batirol (3 pcs)", cost: 20, amount: "3 pcs" },
          { name: "Milo Drink Sachet", cost: 12, amount: "1 sachet" }
        ]
      },
      {
        id: "champ-sugar",
        name: "Brown Sugar",
        cost: 20,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "White Sugar (Tingi pack)", cost: 10, amount: "1/4 cup" }
        ]
      },
      {
        id: "champ-milk",
        name: "Evaporated Milk",
        cost: 25,
        amount: "1/2 cup",
        required: false,
        substitutes: [
          { name: "Bear Brand Powdered Milk", cost: 12, amount: "1 sachet" },
          { name: "Condensed Milk Sachet", cost: 14, amount: "1 sachet" }
        ]
      }
    ]
  },
  {
    id: "dish-4",
    name: "Chicksilog",
    image: "chicksilog.png",
    category: "Almusal",
    subCategory: "Silog",
    ingredientsCount: 4,
    ingredients: [
      {
        id: "silog-chicken",
        name: "Fried Chicken Meat",
        cost: 120,
        amount: "200g",
        required: true,
        substitutes: [
          { name: "Chicken Hotdog", cost: 30, amount: "2 pcs" },
          { name: "Chicken Nuggets (Tingi)", cost: 45, amount: "4 pcs" },
          { name: "Extra Fried Egg", cost: 12, amount: "1 pc" }
        ]
      },
      {
        id: "silog-rice",
        name: "Leftover Rice (Sinangag)",
        cost: 0,
        amount: "1 cup",
        required: true,
        substitutes: []
      },
      {
        id: "silog-garlic",
        name: "Garlic",
        cost: 10,
        amount: "1 clove",
        required: false,
        substitutes: [
          { name: "Garlic (Tingi)", cost: 3, amount: "1 clove" }
        ]
      },
      {
        id: "silog-egg",
        name: "Egg",
        cost: 15,
        amount: "1 pc",
        required: true,
        substitutes: [
          { name: "Small Egg", cost: 10, amount: "1 pc" }
        ]
      }
    ]
  },
  {
    id: "dish-5",
    name: "Bistek Tagalog",
    image: "bistek-tagalog.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Beef",
    ingredientsCount: 8,
    ingredients: [
      {
        id: "bistek-beef",
        name: "Beef Sirloin",
        cost: 120,
        amount: "200g",
        required: true,
        substitutes: [
          { name: "Pork Tenderloin (Porksteak)", cost: 75, amount: "200g" },
          { name: "Tokwa Steak (Tofu)", cost: 35, amount: "300g" },
          { name: "Canned Corned Beef", cost: 45, amount: "1 can" }
        ]
      },
      {
        id: "bistek-soysauce",
        name: "Soy sauce",
        cost: 15,
        amount: "1/4 cup",
        required: true,
        substitutes: [
          { name: "Soy sauce (Tingi Sachet)", cost: 6, amount: "1 sachet" }
        ]
      },
      {
        id: "bistek-calamansi",
        name: "Calamansi",
        cost: 10,
        amount: "2 pcs",
        required: true,
        substitutes: [
          { name: "Vinegar (Tingi substitute)", cost: 5, amount: "1 sachet" }
        ]
      },
      {
        id: "bistek-onion",
        name: "White Onion",
        cost: 10,
        amount: "1 pc",
        required: true,
        substitutes: [
          { name: "Red Onion (Small)", cost: 6, amount: "1 pc" },
          { name: "Spring Onions (Sibuyas Dahon)", cost: 5, amount: "1 bunch" }
        ]
      },
      {
        id: "bistek-garlic",
        name: "Garlic",
        cost: 10,
        amount: "1 clove",
        required: false,
        substitutes: [
          { name: "Garlic (Tingi)", cost: 3, amount: "1 clove" }
        ]
      },
      {
        id: "bistek-oil",
        name: "Cooking oil",
        cost: 10,
        amount: "1 tbsp",
        required: true,
        substitutes: [
          { name: "Cooking oil (Tingi pouch)", cost: 5, amount: "1 pouch" }
        ]
      },
      {
        id: "bistek-water",
        name: "Water",
        cost: 0,
        amount: "1/2 cup",
        required: false,
        substitutes: []
      },
      {
        id: "bistek-oyster",
        name: "Oyster sauce",
        cost: 15,
        amount: "1/2 cup",
        required: false,
        substitutes: [
          { name: "Oyster sauce (Tingi Sachet)", cost: 7, amount: "1 sachet" }
        ]
      }
    ]
  },
  {
    id: "dish-6",
    name: "Kopiko Blanca",
    image: "blanca.png",
    category: "Almusal",
    subCategory: "Drinks",
    ingredientsCount: 1,
    ingredients: [
      {
        id: "blanca-pack",
        name: "Kopiko Blanca Twin Pack",
        cost: 16,
        amount: "1 packet",
        required: true,
        substitutes: [
          { name: "Single Sachet Blanca", cost: 9, amount: "1 single pack" },
          { name: "Black Coffee + Tingi Sugar", cost: 6, amount: "1 set" }
        ]
      }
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
      {
        id: "canton-pack",
        name: "Pancit Canton",
        cost: 17,
        amount: "1 packet",
        required: true,
        substitutes: [
          { name: "Lucky Me Instant Mami", cost: 13, amount: "1 pack" },
          { name: "Payless Pancit Canton (Tipid)", cost: 12, amount: "1 pack" }
        ]
      }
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
      {
        id: "tuna-can",
        name: "Century Tuna",
        cost: 43,
        amount: "1 can",
        required: true,
        substitutes: [
          { name: "555 Sardines (Tomato Sauce)", cost: 24, amount: "1 can" },
          { name: "San Marino Corned Tuna", cost: 38, amount: "1 can" }
        ]
      }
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

function pushViewState(state, addToHistory = true) {
  if (!addToHistory) return;
  const current = history.state;
  if (current && JSON.stringify(current) === JSON.stringify(state)) return;
  history.pushState(state, "");
}

function renderHome(addToHistory = true) {
  isCartVisible = false;
  dishListContainer.innerHTML = dishes.map(dish => renderDishes(dish)).join('');
  pushViewState({ view: "home" }, addToHistory);
}

history.replaceState({ view: "home" }, "");
renderHome(false);

function filterDishes(category, addToHistory = true) {
  isCartVisible = false;
  const categoryDish = dishes.filter(currentDish => currentDish.category === category);

  dishListContainer.innerHTML = categoryDish.map((dish) => {
    return renderDishes(dish);
  }).join('');
  pushViewState({ view: "category", category }, addToHistory);
}

function filterSubDishes(subCategory, addToHistory = true) {
  isCartVisible = false;
  const categoryDish = dishes.filter(currentDish => currentDish.subCategory === subCategory);
  if (categoryDish.length === 0) {
    dishListContainer.innerHTML = `<p>No dishes found for sub-category: ${subCategory}</p>`;
    pushViewState({ view: "subCategory", subCategory }, addToHistory);
    return;
  }
  dishListContainer.innerHTML = categoryDish.map((dish) => {
    return renderDishes(dish);
  }).join('');
  pushViewState({ view: "subCategory", subCategory }, addToHistory);
}

homeToggle.addEventListener("click", () => {
  renderHome();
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

function renderCart(addToHistory = true) {
  isCartVisible = true;
  if (cart.length === 0) {
    dishListContainer.innerHTML = `<p>Your cart is empty.</p>`;
  } else {
    const addedDishList = cart.map((item) => {
      return renderDishes(item, false);
    });
    dishListContainer.innerHTML = addedDishList.join('');
  }
  pushViewState({ view: "cart" }, addToHistory);
}

function renderDishOptions(selectedDish, addToHistory = true) {
  isCartVisible = true;
  dishListContainer.innerHTML = `
    <div class="dish-option">
      <button class="option-button" id="view-ingredients">View Ingredients</button>
      <button class="option-button" id="play-game">Budget Your Ingredients (Game)</button>
    </div>
  `;

  const viewIngredientsButton = document.getElementById('view-ingredients');
  const playGameButton = document.getElementById('play-game');

  viewIngredientsButton.addEventListener('click', () => {
    displayDishDetails(selectedDish);
  });

  playGameButton.addEventListener('click', () => {
    renderBudgetSetup(selectedDish);
  });

  backToCart();
  pushViewState({ view: "options", dishId: selectedDish.id }, addToHistory);
}

// Cart
cartToggle.addEventListener("click", () => {
  renderCart();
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
    renderDishOptions(selectedDish);
  }
});

function displayDishDetails(dish, addToHistory = true) {
  isCartVisible = false;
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
  pushViewState({ view: "details", dishId: dish.id }, addToHistory);
};

function renderBudgetSetup(dish, addToHistory = true) {
  isCartVisible = false;
  const originalCost = getDishCost(dish);
  const defaultBudget = Math.max(10, Math.round(originalCost * 0.75)); // set default budget to 75% of original cost, 
  // but not less than 10 pesos 

  dishListContainer.innerHTML = `
    <div class="budget-setup-card">
      <h2>Budget Your Ingredients Challenge</h2>
      <p class="budget-subtitle">Can you cook this dish strictly within your budget? Alter ingredients and choose cheaper substitutes!</p>

      <div class="dish-preview">
        <img src="assets/${dish.image}" alt="${dish.name}">
        <div>
          <h3>${dish.name}</h3>
          <p>Original Recipe Cost: <strong>₱${originalCost.toFixed(2)}</strong></p>
          <small style="color: var(--muted-color);">${dish.ingredients.length} ingredients in recipe</small>
        </div>
      </div>

      <div class="budget-input-section">
        <label for="budget-input">Enter Your Target Budget (₱):</label>
        <div class="budget-input-wrapper">
          <span class="budget-currency-symbol">₱</span>
          <input type="number" id="budget-input" min="10" max="2000" step="5" value="${defaultBudget}">
        </div>

        <div class="preset-container">
          <button type="button" class="preset-btn" data-ratio="0.5">Tipid Mode (50% — ₱${Math.round(originalCost * 0.5)})</button>
          <button type="button" class="preset-btn" data-ratio="0.75">Sakto Lang (75% — ₱${Math.round(originalCost * 0.75)})</button>
          <button type="button" class="preset-btn" data-ratio="1.0">Full Recipe (100% — ₱${originalCost})</button>
        </div>
      </div>

      <button id="start-budget-challenge-btn" class="cook-button enabled">Start Budget Challenge →</button>
    </div>
  `;

  const budgetInput = document.getElementById('budget-input');
  dishListContainer.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const ratio = parseFloat(btn.dataset.ratio);
      budgetInput.value = Math.max(5, Math.round(originalCost * ratio));
    });
  });

  const startChallengeBtn = document.getElementById('start-budget-challenge-btn');
  startChallengeBtn.addEventListener('click', () => {
    const userBudget = parseFloat(budgetInput.value);
    if (Number.isNaN(userBudget) || userBudget < 5) {
      alert("Please enter a valid budget of at least ₱5.");
      return;
    } else if (userBudget > 2000) {
      alert("Please enter a budget of no more than ₱2000.");
      return;
    }

    if (userBudget <= originalCost) {
      renderBudgetGame(dish, userBudget);
    } else {
      alert(`Your budget of ₱${userBudget.toFixed(2)} exceeds the original recipe cost of ₱${originalCost.toFixed(2)}. Please enter a budget less than or equal to the original cost.`);
    }
  });

  backToCart();
  pushViewState({ view: "budgetSetup", dishId: dish.id }, addToHistory);
}

function renderBudgetGame(dish, userBudget, addToHistory = true) {
  isCartVisible = false;
  const originalCost = getDishCost(dish);

  // Track the player's current choices in memory
  const selections = dish.ingredients.map(ingredient => {
    const options = [
      {
        name: ingredient.name,
        cost: ingredient.cost,
        amount: ingredient.amount,
        isOriginal: true
      },
      ...ingredient.substitutes.map(sub => ({
        name: sub.name,
        cost: sub.cost,
        amount: sub.amount,
        isOriginal: false
      }))
    ];

    return {
      id: ingredient.id,
      originalName: ingredient.name,
      originalCost: ingredient.cost,
      required: ingredient.required !== false,
      selected: true,
      selectedIndex: 0,
      options
    };
  });

  // Lowest possible cost if every required ingredient uses its cheapest option and optionals are skipped
  const minPossibleCost = selections.reduce((sum, item) => {
    if (!item.required) return sum;
    const cheapest = Math.min(...item.options.map(opt => opt.cost));
    return sum + cheapest;
  }, 0);

  let hintsLeft = 2;
  let activeHintIndex = null;
  let hintMessage = "";

  function getTotalSpent() {
    return selections.reduce((total, item) => {
      if (!item.selected) return total;
      return total + item.options[item.selectedIndex].cost;
    }, 0);
  }

  function findBestTipidHint() {
    let bestIndex = -1;
    let maxSavings = 0;
    let suggestionText = "";

    selections.forEach((item, idx) => {
      if (!item.selected) return;
      const currentOption = item.options[item.selectedIndex];

      item.options.forEach(opt => {
        const savings = currentOption.cost - opt.cost;
        if (savings > maxSavings) {
          maxSavings = savings;
          bestIndex = idx;
          suggestionText = `Swap ${currentOption.name} (₱${currentOption.cost.toFixed(2)}) → ${opt.name} (₱${opt.cost.toFixed(2)}) to save ₱${savings.toFixed(2)}!`;
        }
      });

      if (!item.required && currentOption.cost > maxSavings) {
        maxSavings = currentOption.cost;
        bestIndex = idx;
        suggestionText = `Uncheck optional "${currentOption.name}" to save ₱${currentOption.cost.toFixed(2)}!`;
      }
    });

    return { bestIndex, suggestionText };
  }

  function updateGameView() {
    const totalSpent = getTotalSpent();
    const remaining = userBudget - totalSpent;
    const isOverBudget = remaining < 0;
    const budgetImpossible = userBudget < minPossibleCost;

    const usedPercent = userBudget > 0 ? Math.min(100, Math.round((totalSpent / userBudget) * 100)) : 100;
    const progressClass = isOverBudget ? "over" : usedPercent >= 85 ? "warning" : "under";

    dishListContainer.innerHTML = `
      <div class="budget-game-card">
        <h2>Budget Challenge: ${dish.name}</h2>
        <p class="budget-subtitle">Swap to cheaper substitutes or uncheck optional ingredients to fit your budget!</p>

        <div class="dish-preview">
          <img src="assets/${dish.image}" alt="${dish.name}">
          <div>
            <h3>${dish.name}</h3>
            <p>Original Cost: <strong>₱${originalCost.toFixed(2)}</strong></p>
            <small style="color: var(--muted-color);">Minimum possible cost: ₱${minPossibleCost.toFixed(2)}</small>
          </div>
        </div>

        <div class="budget-status-bar">
          <div class="budget-metrics-grid">
            <div class="budget-metric-box">
              <div class="budget-metric-label">Your Budget</div>
              <div class="budget-metric-value">₱${userBudget.toFixed(2)}</div>
            </div>
            <div class="budget-metric-box">
              <div class="budget-metric-label">Current Total</div>
              <div class="budget-metric-value ${isOverBudget ? "negative" : "positive"}">₱${totalSpent.toFixed(2)}</div>
            </div>
            <div class="budget-metric-box">
              <div class="budget-metric-label">${isOverBudget ? "Over By" : "Remaining"}</div>
              <div class="budget-metric-value ${isOverBudget ? "negative" : "positive"}">
                ${isOverBudget ? `-₱${Math.abs(remaining).toFixed(2)}` : `₱${remaining.toFixed(2)}`}
              </div>
            </div>
          </div>

          <div class="budget-progress-track">
            <div class="budget-progress-fill ${progressClass}" style="width: ${usedPercent}%"></div>
          </div>

          ${budgetImpossible ? `
            <div class="budget-alert-banner danger">
              <span>Even with the cheapest swaps (₱${minPossibleCost.toFixed(2)}), ₱${userBudget.toFixed(2)} isn't enough for all required ingredients. Try raising your budget!</span>
            </div>
          ` : isOverBudget ? `
            <div class="budget-alert-banner danger">
              <span>Over budget by ₱${Math.abs(remaining).toFixed(2)}. Swap expensive items or skip optional ingredients!</span>
            </div>
          ` : `
            <div class="budget-alert-banner ok">
              <span>Pasok sa budget! You have ₱${remaining.toFixed(2)} to spare — ready to cook!</span>
            </div>
          `}
        </div>

        ${hintMessage ? `
          <div class="budget-alert-banner hint">
            <span><strong>Tipid Hint:</strong> ${hintMessage}</span>
          </div>
        ` : ""}

        <div class="ingredient-game-list">
          ${selections.map((item, index) => {
            const currentChoice = item.options[item.selectedIndex];
            const activeCost = item.selected ? currentChoice.cost : 0;
            const itemSavings = item.originalCost - activeCost;
            const isHinted = activeHintIndex === index;

            return `
              <div class="ingredient-game-card ${!item.selected ? "omitted" : ""} ${isHinted ? "hint-highlight" : ""}">
                <div class="ingredient-game-card-header">
                  <label class="ingredient-checkbox-label">
                    <input
                      type="checkbox"
                      class="ingredient-toggle"
                      data-index="${index}"
                      ${item.selected ? "checked" : ""}
                      ${item.required ? "disabled" : ""}
                    >
                    <span>${item.originalName}</span>
                  </label>
                  <span class="ingredient-badge ${item.required ? "required" : "optional"}">
                    ${item.required ? "Required" : "Optional"}
                  </span>
                </div>

                ${item.options.length > 1 ? `
                  <div class="ingredient-substitute-control">
                    <label for="sub-select-${index}">Choose option / substitute:</label>
                    <select id="sub-select-${index}" class="substitute-select" data-index="${index}" ${!item.selected ? "disabled" : ""}>
                      ${item.options.map((opt, optIdx) => {
                        const diff = item.originalCost - opt.cost;
                        const labelTag = opt.isOriginal
                          ? "Original"
                          : diff > 0
                            ? `Save ₱${diff.toFixed(2)}`
                            : "Substitute";
                        return `
                          <option value="${optIdx}" ${optIdx === item.selectedIndex ? "selected" : ""}>
                            ${opt.name} (${opt.amount}) — ₱${opt.cost.toFixed(2)} [${labelTag}]
                          </option>
                        `;
                      }).join("")}
                    </select>
                  </div>
                ` : `
                  <div class="fixed-ingredient-note">
                    ${currentChoice.amount} — Fixed ingredient (no substitute available)
                  </div>
                `}

                <div class="ingredient-cost-summary">
                  <span class="active-cost">
                    ${item.selected ? `Selected: ₱${activeCost.toFixed(2)}` : "Omitted (₱0.00)"}
                  </span>
                  ${itemSavings > 0 ? `<span class="savings-pill">Saved ₱${itemSavings.toFixed(2)}</span>` : ""}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="game-action-buttons">
          <div class="game-secondary-actions">
            <button type="button" id="tipid-hint-btn" class="hint-button" ${hintsLeft === 0 || !isOverBudget ? "disabled" : ""}>
              Tipid Hint (${hintsLeft} left)
            </button>
            <button type="button" id="change-budget-btn" class="change-budget-btn">
              Change Budget
            </button>
          </div>

          <button
            type="button"
            id="cook-dish-btn"
            class="cook-button ${isOverBudget ? "disabled" : "enabled"}"
            ${isOverBudget ? "disabled" : ""}
          >
            ${isOverBudget ? "Over Budget — Adjust Ingredients First" : "Cook Dish Now!"}
          </button>
        </div>
      </div>
    `;

    // Toggle optional ingredients
    dishListContainer.querySelectorAll('.ingredient-toggle').forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const idx = parseInt(e.target.dataset.index, 10);
        selections[idx].selected = e.target.checked;
        activeHintIndex = null;
        hintMessage = "";
        updateGameView();
      });
    });

    // Switch between original and substitutes
    dishListContainer.querySelectorAll('.substitute-select').forEach(select => {
      select.addEventListener('change', (e) => {
        const idx = parseInt(e.target.dataset.index, 10);
        selections[idx].selectedIndex = parseInt(e.target.value, 10);
        activeHintIndex = null;
        hintMessage = "";
        updateGameView();
      });
    });

    // Tipid Hint button
    const hintBtn = document.getElementById('tipid-hint-btn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        if (hintsLeft <= 0) return;
        const { bestIndex, suggestionText } = findBestTipidHint();
        if (bestIndex !== -1) {
          hintsLeft -= 1;
          activeHintIndex = bestIndex;
          hintMessage = suggestionText;
        } else {
          hintMessage = "You're already at the cheapest possible combination for this recipe!";
        }
        updateGameView();
      });
    }

    // Change Budget button
    const changeBudgetBtn = document.getElementById('change-budget-btn');
    if (changeBudgetBtn) {
      changeBudgetBtn.addEventListener('click', () => {
        renderBudgetSetup(dish);
      });
    }

    // Cook Dish button (Win state)
    const cookBtn = document.getElementById('cook-dish-btn');
    if (cookBtn) {
      cookBtn.addEventListener('click', () => {
        if (getTotalSpent() <= userBudget) {
          renderBudgetResult(dish, userBudget, selections, getTotalSpent());
        }
      });
    }

    backToCart();
  }

  updateGameView();
  pushViewState({ view: "budgetGame", dishId: dish.id, userBudget }, addToHistory);
}

function renderBudgetResult(dish, userBudget, selections, totalSpent, addToHistory = true) {
  isCartVisible = false;
  const originalCost = getDishCost(dish);
  const totalSaved = Math.max(0, originalCost - totalSpent);
  const remaining = Math.max(0, userBudget - totalSpent);

  const swappedCount = selections.filter(item => item.selected && item.selectedIndex > 0).length;
  const omittedCount = selections.filter(item => !item.selected).length;

  let rankTitle = "Sakto Budget Planner";
  if (totalSpent <= originalCost * 0.55) {
    rankTitle = "Petsa de Peligro Legend!";
  } else if (swappedCount > 0 || omittedCount > 0) {
    rankTitle = "Certified Diskarte Chef!";
  }

  dishListContainer.innerHTML = `
    <div class="budget-result-card">
      <h2>${dish.name} is Cooked!</h2>
      <p class="budget-subtitle">You completed the meal strictly within your ₱${userBudget.toFixed(2)} budget.</p>

      <div class="result-header-badge">
        <img class="result-dish-image" src="assets/${dish.image}" alt="${dish.name}">
        <span class="result-badge-pill">${rankTitle}</span>
      </div>

      <div class="result-stats-grid">
        <div class="result-stat-box">
          <div class="result-stat-label">Target Budget</div>
          <div class="result-stat-value">₱${userBudget.toFixed(2)}</div>
        </div>
        <div class="result-stat-box">
          <div class="result-stat-label">Final Spent</div>
          <div class="result-stat-value">₱${totalSpent.toFixed(2)}</div>
        </div>
        <div class="result-stat-box">
          <div class="result-stat-label">Saved vs Original</div>
          <div class="result-stat-value">₱${totalSaved.toFixed(2)}</div>
        </div>
        <div class="result-stat-box">
          <div class="result-stat-label">Money Left</div>
          <div class="result-stat-value">₱${remaining.toFixed(2)}</div>
        </div>
      </div>

      <h3>Palengke Receipt (${swappedCount} swapped, ${omittedCount} skipped)</h3>
      <ul class="swapped-list">
        ${selections.map(item => {
          if (!item.selected) {
            return `
              <li class="swapped-item">
                <span>${item.originalName} <em>(Skipped optional)</em></span>
                <strong>₱0.00</strong>
              </li>
            `;
          }
          const choice = item.options[item.selectedIndex];
          return `
            <li class="swapped-item">
              <span>
                ${choice.name} (${choice.amount})
                ${!choice.isOriginal ? `<small style="color: var(--muted-color);"> — replaced ${item.originalName}</small>` : ""}
              </span>
              <strong>₱${choice.cost.toFixed(2)}</strong>
            </li>
          `;
        }).join("")}
      </ul>

      <button type="button" id="play-again-btn" class="cook-button enabled">
        Play Again (Try a Harder Budget)
      </button>
    </div>
  `;

  document.getElementById('play-again-btn').addEventListener('click', () => {
    renderBudgetSetup(dish);
  });

  backToCart();
  backToDishList();
  pushViewState({ view: "budgetResult", dishId: dish.id, userBudget, selections, totalSpent }, addToHistory);
}

// Handle browser Back / Forward buttons inside the app
window.addEventListener("popstate", (event) => {
  const state = event.state || { view: "home" };
  const dish = state.dishId ? dishes.find(d => d.id === state.dishId) : null;

  switch (state.view) {
    case "category":
      filterDishes(state.category, false);
      break;
    case "subCategory":
      filterSubDishes(state.subCategory, false);
      break;
    case "cart":
      renderCart(false);
      break;
    case "options":
      if (dish) renderDishOptions(dish, false);
      else renderCart(false);
      break;
    case "details":
      if (dish) displayDishDetails(dish, false);
      else renderHome(false);
      break;
    case "budgetSetup":
      if (dish) renderBudgetSetup(dish, false);
      else renderHome(false);
      break;
    case "budgetGame":
      if (dish) renderBudgetGame(dish, state.userBudget, false);
      else renderHome(false);
      break;
    case "budgetResult":
      if (dish && state.selections) {
        renderBudgetResult(dish, state.userBudget, state.selections, state.totalSpent, false);
      } else {
        renderHome(false);
      }
      break;
    case "home":
    default:
      renderHome(false);
      break;
  }
});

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
    renderHome();
  });
  getBackButtonsContainer().appendChild(backButton);
};

function backToCart() {
  const backButton = document.createElement('button');
  backButton.textContent = '← Back to Cart';
  backButton.classList.add('back-button');

  backButton.addEventListener('click', () => {
    renderCart();
  });

  getBackButtonsContainer().appendChild(backButton);
}