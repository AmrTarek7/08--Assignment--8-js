// Meal - Name, description, difficulty, region, reviews, rating, prepTime, cookTime, servings

var meals = [
  {
    name: "Greek Moussaka",
    desc: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate",
    region: "Mediterranean",
    rating: 4.8,
    reviews: 234,

    prepTime: 30,
    cookTime: 60,
    servings: 4,

    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],

    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, and oregano. Simmer for 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake until golden brown and bubbling.",
      "Rest before serving.",
    ],

    chefTips: [
      "Salt eggplant to remove bitterness.",
      "Don't skip the resting time.",
      "Use ground beef if lamb is unavailable.",
      "Make ahead and reheat before serving.",
    ],

    nutrition: {
      calories: 580,
      protein: 36,
      carbohydrates: 32,
      fat: 32,
      fiber: 8,
      sodium: 820,
    },

    imageSrc: "./imgs/Greek-Moussaka-meal.jpg",
  },

  {
    name: "Chicken Alfredo Pasta",
    desc: "Creamy pasta with grilled chicken and parmesan",
    difficulty: "Easy",
    region: "Italian",
    rating: 4.9,
    reviews: 538,

    prepTime: 20,
    cookTime: 25,
    servings: 4,

    ingredients: [
      "300g fettuccine",
      "2 chicken breasts",
      "2 cups heavy cream",
      "100g parmesan cheese",
      "2 cloves garlic",
      "2 tbsp butter",
      "Salt",
      "Black pepper",
    ],

    instructions: [
      "Cook the pasta until al dente.",
      "Season and grill the chicken.",
      "Melt butter and cook garlic.",
      "Add cream and parmesan.",
      "Slice the chicken.",
      "Mix pasta with the sauce.",
      "Top with chicken and serve.",
    ],

    chefTips: [
      "Use freshly grated parmesan.",
      "Don't overcook the pasta.",
      "Slice chicken after resting.",
      "Add parsley for freshness.",
    ],

    nutrition: {
      calories: 690,
      protein: 42,
      carbohydrates: 48,
      fat: 37,
      fiber: 3,
      sodium: 760,
    },

    imageSrc: "./imgs/One-Pot-Chicken-Alfredo-meal.webp",
  },

  {
    name: "Beef Tacos",
    desc: "Crispy tacos filled with seasoned ground beef",
    difficulty: "Easy",
    region: "Mexican",
    rating: 4.6,
    reviews: 387,

    prepTime: 15,
    cookTime: 20,
    servings: 4,

    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion",
      "2 tomatoes",
      "Lettuce",
      "Cheddar cheese",
      "Taco seasoning",
      "Sour cream",
    ],

    instructions: [
      "Cook onion until soft.",
      "Brown the ground beef.",
      "Add taco seasoning.",
      "Warm the taco shells.",
      "Fill shells with beef.",
      "Add vegetables and cheese.",
      "Serve with sour cream.",
    ],

    chefTips: [
      "Warm shells before serving.",
      "Drain excess fat from beef.",
      "Add avocado for extra flavor.",
      "Serve with fresh salsa.",
    ],

    nutrition: {
      calories: 540,
      protein: 31,
      carbohydrates: 35,
      fat: 29,
      fiber: 5,
      sodium: 840,
    },

    imageSrc: "./imgs/beef-tacos-meal.webp",
  },

  {
    name: "Vegetable Stir Fry",
    desc: "Fresh vegetables tossed in a savory soy garlic sauce",
    difficulty: "Easy",
    region: "Asian",
    rating: 4.5,
    reviews: 296,

    prepTime: 15,
    cookTime: 10,
    servings: 2,

    ingredients: [
      "Broccoli florets",
      "Bell peppers",
      "Carrots",
      "Snap peas",
      "Soy sauce",
      "Garlic",
      "Sesame oil",
      "Cooked rice",
    ],

    instructions: [
      "Heat sesame oil.",
      "Cook garlic until fragrant.",
      "Add hard vegetables first.",
      "Stir in remaining vegetables.",
      "Pour in soy sauce.",
      "Cook until crisp-tender.",
      "Serve over rice.",
    ],

    chefTips: [
      "Keep vegetables slightly crunchy.",
      "Cook on high heat.",
      "Don't overcrowd the pan.",
      "Top with sesame seeds.",
    ],

    nutrition: {
      calories: 360,
      protein: 12,
      carbohydrates: 46,
      fat: 14,
      fiber: 8,
      sodium: 610,
    },

    imageSrc: "./imgs/vegetable-stir-fry-meal.jpg",
  },

  {
    name: "Egyptian Koshary",
    desc: "Egypt's famous street food made with rice, lentils, pasta, chickpeas, and spicy tomato sauce",
    difficulty: "Medium",
    region: "Egyptian",
    rating: 4.9,
    reviews: 678,

    prepTime: 25,
    cookTime: 45,
    servings: 4,

    ingredients: [
      "2 cups rice",
      "1 cup brown lentils",
      "250g macaroni",
      "1 cup chickpeas",
      "2 large onions",
      "3 cups tomato sauce",
      "4 cloves garlic",
      "2 tbsp vinegar",
      "1 tsp cumin",
      "Vegetable oil",
    ],

    instructions: [
      "Cook the lentils until tender.",
      "Cook the rice separately.",
      "Boil the macaroni until al dente.",
      "Fry the onions until crispy.",
      "Prepare the tomato garlic sauce.",
      "Layer rice, lentils, pasta, and chickpeas.",
      "Top with sauce and crispy onions.",
    ],

    chefTips: [
      "Fry onions slowly for maximum crispiness.",
      "Serve with garlic vinegar.",
      "Add hot sauce for authentic flavor.",
      "Mix everything before eating.",
    ],

    nutrition: {
      calories: 640,
      protein: 20,
      carbohydrates: 108,
      fat: 14,
      fiber: 16,
      sodium: 720,
    },

    imageSrc: "./imgs/Egyptian-Koshari-meal.jpg",
  },
];

var currentRandomIndex = -1;
generateRandomIndex();
function generateRandomIndex() {
  var randomIndex = Math.floor(Math.random() * meals.length);

  // debugger;
  while (currentRandomIndex === randomIndex) {
    // debugger;
    var randomIndex = Math.floor(Math.random() * meals.length);
  }
  currentRandomIndex = randomIndex;

  // console.log(randomIndex);

  dispalayMeal(randomIndex);
}

function dispalayMeal(mealIndex) {
  var meal = meals[mealIndex];

  var prepTime = meal.prepTime + meal.cookTime;

  var extendedPreparationTimeElem = document.getElementById(
    "extendedPreparationTime",
  );
  extendedPreparationTimeElem.classList.toggle("opacity-0");

  if (prepTime >= 45) {
    extendedPreparationTimeElem.classList.toggle("opacity-0");
  }

  for (var key in meal) {
    // if (!Object.hasOwn(object, key)) continue;
    // console.log(key);
    var element = meal[key];

    if (
      typeof element === "number" ||
      (typeof element === "string" && key !== "imageSrc")
    ) {
      // console.log("key", key);
      // console.log(element);
      if (!document.getElementById(key)) return;
      document.getElementById(key).innerHTML = element;
      // -------------------------------------------------
    } else if (key === "imageSrc") {
      document.getElementById(key).setAttribute("src", element);
      document.getElementById(key).setAttribute("alt", meal.desc);
      // console.log(document.getElementById(key));
      // -----------------------------------------------------
    } else if (key === "ingredients") {
      var list = document.getElementById(key);
      list.innerHTML = "";

      for (let i = 0; i < meal[key].length; i++) {
        var main = document.createElement("li");
        var number = document.createElement("span");
        var textAfterNum = document.createElement("span");

        number.innerHTML = `${i + 1}`;
        number.classList = `text-white bg-orange-500 list-number-ingredient fs-7 me-3 rounded-circle`;
        textAfterNum.innerHTML = `${meal[key][i]}`;

        // console.log(textAfterNum);

        main.append(number, textAfterNum);
        list.append(main);
      }
    } else if (key === "instructions") {
      var ingredientsList = document.getElementById(key);
      ingredientsList.innerHTML = "";

      for (let i = 0; i < meal[key].length; i++) {
        var main = document.createElement("li");
        var number = document.createElement("span");
        var textAfterNum = document.createElement("span");

        number.innerHTML = `${i + 1}`;
        number.classList = `text-white bg-orange-500 fw-bold list-number-instructions fs-5 me-2 rounded-4`;
        textAfterNum.innerHTML = `${meal[key][i]}`;

        // console.log(textAfterNum);

        main.append(number, textAfterNum);
        ingredientsList.append(main);
      }
    } else if (key === "chefTips") {
      var chefTipsList = document.getElementById(key);
      chefTipsList.innerHTML = "";

      for (let i = 0; i < meal[key].length; i++) {
        var main = document.createElement("div");
        var p = document.createElement("p");
        var chefTipIcon = document.createElement("span");
        var chefTipText = document.createElement("span");

        chefTipIcon.classList = `fa-solid fa-circle-check text-amber-600 fs-6 me-2`;
        chefTipText.innerHTML = `${meal[key][i]}`;
        p.classList = `ms-3`;
        p.append(chefTipIcon, chefTipText);
        main.classList = "chef-tip";

        main.append(p);
        chefTipsList.append(main);
      }
    } else if (key === "nutrition") {
      nutritionElem = meal[key];
      for (const key in nutritionElem) {
        document.getElementById(key).innerHTML = `${nutritionElem[key]}`;
      }
      console.log(nutritionElem);
    } else {
      console.log(`Hello World !`);
    }
  }
}
// opacity-0
