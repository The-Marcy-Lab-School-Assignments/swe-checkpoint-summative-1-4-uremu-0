// DOM Helpers
//
// Functions for reading from and writing to the DOM.
// These functions should NOT make any fetch() calls.

// renderRecipes(recipes) — clears the recipe list and renders a card for
// each recipe showing its image, name, cuisine + difficulty, and rating.
// Also updates the recipe count display.
//
// After this function runs, #recipes-list should contain one <li> per recipe:
//
//   <ul id="recipes-list">
//     <li>
//       <img src="https://..." alt="Margherita Pizza">
//       <h3>Margherita Pizza</h3>
//       <p>Italian · Easy</p>
//       <p>★ 4.6</p>
//     </li>
//     <!-- one <li> per recipe -->
//   </ul>
//
// What you'll need: document.querySelector, element.innerHTML, element.textContent,
// document.createElement, element.setAttribute, element.append, array iteration.
export const renderRecipes = (recipes) => {
  const recipesList = document.querySelector('#recipes-list');
  const recipeCount = document.querySelector('#recipe-count');

  recipesList.innerHTML = '';
  recipeCount.textContent = recipes.length;

  recipes.forEach((recipe) => {
    const recipeItem = document.createElement('li');
    const image = document.createElement('img');
    const name = document.createElement('h3');
    const details = document.createElement('p');
    const rating = document.createElement('p');

    image.setAttribute('src', recipe.image);
    image.setAttribute('alt', recipe.name);
    name.textContent = recipe.name;
    details.textContent = `${recipe.cuisine} · ${recipe.difficulty}`;
    rating.textContent = `★ ${recipe.rating}`;

    recipeItem.append(image, name, details, rating);
    recipesList.append(recipeItem);
  });
};

// renderError(message) — shows an error message on the page when something
// goes wrong, or hides it when the message is cleared.
//
// The #error-message element starts with the .hidden class in index.html.
// A truthy message should make it visible; a falsy message should hide it again.
//
// What you'll need: document.querySelector, element.textContent,
// element.classList.add, element.classList.remove.
export const renderError = (message) => {
  const errorMessage = document.querySelector('#error-message');

  if (message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    return;
  }

  errorMessage.textContent = '';
  errorMessage.classList.add('hidden');
};
