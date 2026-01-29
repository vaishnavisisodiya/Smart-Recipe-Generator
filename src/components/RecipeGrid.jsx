import React from 'react';
import RecipeCard from './RecipeCard';
import '../styles/RecipeGrid.css';

function RecipeGrid({ recipes, savedRecipes, ratings, onViewRecipe, onToggleSave, onRate }) {
  return (
    <div className="recipe-grid-container">
      <div className="results-header">
        <h2>Found {recipes.length} Recipe{recipes.length !== 1 ? 's' : ''}</h2>
        <p>Click any recipe to see full details and instructions</p>
      </div>

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isSaved={savedRecipes.some(r => r.id === recipe.id)}
            rating={ratings[recipe.id]}
            onView={() => onViewRecipe(recipe.id)}
            onToggleSave={() => onToggleSave(recipe)}
            onRate={(rating) => onRate(recipe.id, rating)}
          />
        ))}
      </div>
    </div>
  );
}

export default RecipeGrid;
