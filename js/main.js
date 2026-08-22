const dishes = [
  {
    id: "dish-1",
    name: "Chicken Adobo",
    image: "chicken-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Adobo",
    estimatedCost: 189.00,
    ingredientsCount: 8
  },
  {
    id: "dish-2",
    name: "Pork Adobo",
    image: "pork-adobo.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Adobo",
    estimatedCost: 189.00,
    ingredientsCount: 8
  },
  {
    id: "dish-3",
    name: "Champorado",
    image: "champorado.png",
    category: "Almusal",
    subCategory: "Rice porridge",
    estimatedCost: 189.00,
    ingredientsCount: 5
  },
  {
    id: "dish-4",
    name: "Chicksilog",
    image: "chicksilog.png",
    category: "Almusal",
    subCategory: "Silog",
    estimatedCost: 189.00,
    ingredientsCount: 6
  },
  {
    id: "dish-5",
    name: "Bistek Tagalog",
    image: "bistek-tagalog.png",
    category: "Hapunan at Tanghalian",
    subCategory: "Beef",
    estimatedCost: 189.00,
    ingredientsCount: 6
  },
  {
    id: "dish-6",
    name: "Kopiko Blanca",
    image: "blanca.png",
    category: "Instant",
    subCategory: "Drinks",
    estimatedCost: 189.00,
    ingredientsCount: 1
  },
  {
    id: "dish-7",
    name: "Pancit Canton",
    image: "pancit-canton.png",
    category: "Instant",
    subCategory: "Noodles",
    estimatedCost: 189.00,
    ingredientsCount: 1
  },
  {
    id: "dish-8",
    name: "Century Tuna",
    image: "century.png",
    category: "Instant",
    subCategory: "Canned food",
    estimatedCost: 189.00,
    ingredientsCount: 1
  }
];

const dishList = dishes.map((dish) => {
  return `
    <div class="dish" id="${dish.id}">
      <img src="assets/${dish.image}" alt="${dish.name}">
      <p>${dish.name}</p>
      <p>Sub-category: ${dish.subCategory}</p>
      <p>Category: ${dish.category}</p>
      <p>Approximate price: ₱${dish.estimatedCost.toFixed(2)}</p>
      <p>Number of ingredients: ${dish.ingredientsCount}</p>
    </div> 
  `;
});

/*
console.log(dishList);
*/
const dishListContainer = document.getElementById('dish-list');
dishListContainer.innerHTML = dishList.join('');
/*
console.log(dishListContainer);
*/

/*filter then pass it on the eventlisterner*/ 

const breakFastToggle= document.getElementById('breakfast-toggle');


  
breakFastToggle.addEventListener("click", () => {
  const almusalDish = dishes.filter(almusal => almusal.category === "Almusal");
  dishListContainer.innerHTML = almusalDish.map((dish) => {
    return `
      <div class="dish" id="${dish.id}">
        <img src="assets/${dish.image}" alt="${dish.name}">
        <p>${dish.name}</p>
        <p>Sub-category: ${dish.subCategory}</p>
        <p>Category: ${dish.category}</p>
        <p>Approximate price: ₱${dish.estimatedCost.toFixed(2)}</p>
        <p>Number of ingredients: ${dish.ingredientsCount}</p>
      </div> 
    `;
  }).join('');
});

console.log(dishListContainer);

