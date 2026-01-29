import React from 'react';
import RecipeCard from './RecipeCard';
import '../styles/SavedRecipes.css';

function SavedRecipes({ recipes, ratings, onViewRecipe, onToggleSave, onRate }) {
  if (recipes.length === 0) {
    return (
      <div className="saved-empty">
        <div className="empty-icon">💔</div>
        <h2>No Saved Recipes Yet</h2>
        <p>Start exploring and save your favorite recipes!</p>
        <p className="empty-hint">Click the ❤️ button on any recipe to save it here</p>
      </div>
    );
  }

  // Sort by rating (highest first), then by save order
  const sortedRecipes = [...recipes].sort((a, b) => {
    const ratingA = ratings[a.id] || 0;
    const ratingB = ratings[b.id] || 0;
    return ratingB - ratingA;
  });

  const highRated = sortedRecipes.filter(r => ratings[r.id] >= 4);
  const others = sortedRecipes.filter(r => (ratings[r.id] || 0) < 4);

  return (
    <div className="saved-recipes-container">
      <div className="saved-header">
        <h2>❤️ Your Saved Recipes ({recipes.length})</h2>
        <p>Your personal collection of favorite recipes</p>
      </div>

      {highRated.length > 0 && (
        <div className="saved-section">
          <h3 className="section-title">⭐ Highly Rated ({highRated.length})</h3>
          <div className="recipe-grid">
            {highRated.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isSaved={true}
                rating={ratings[recipe.id]}
                onView={() => onViewRecipe(recipe.id)}
                onToggleSave={() => onToggleSave(recipe)}
                onRate={(rating) => onRate(recipe.id, rating)}
              />
            ))}
          </div>
        </div>
      )}

      {others.length > 0 && (
        <div className="saved-section">
          <h3 className="section-title">
            {highRated.length > 0 ? 'Other Saved Recipes' : 'All Saved Recipes'}
          </h3>
          <div className="recipe-grid">
            {others.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isSaved={true}
                rating={ratings[recipe.id]}
                onView={() => onViewRecipe(recipe.id)}
                onToggleSave={() => onToggleSave(recipe)}
                onRate={(rating) => onRate(recipe.id, rating)}
              />
            ))}
          </div>
        </div>
      )}

      <div className="saved-tips">
        <p>💡 Tip: Rate your recipes to see them organized by rating!</p>
      </div>
    </div>
  );
}

export default SavedRecipes;
