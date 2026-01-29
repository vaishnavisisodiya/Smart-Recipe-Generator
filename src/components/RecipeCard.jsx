import React, { useState } from 'react';
import '../styles/RecipeCard.css';

function RecipeCard({ recipe, isSaved, rating, onView, onToggleSave, onRate }) {
  const [showRating, setShowRating] = useState(false);

  const getDietaryBadges = () => {
    const badges = [];
    if (recipe.vegetarian) badges.push({ icon: '🌱', text: 'Vegetarian' });
    if (recipe.vegan) badges.push({ icon: '🥬', text: 'Vegan' });
    if (recipe.glutenFree) badges.push({ icon: '🌾', text: 'Gluten Free' });
    if (recipe.dairyFree) badges.push({ icon: '🥛', text: 'Dairy Free' });
    return badges.slice(0, 2);
  };

  const usedCount = recipe.usedIngredients?.length || 0;
  const missedCount = recipe.missedIngredients?.length || 0;
  const totalCount = usedCount + missedCount;
  const matchPercentage = totalCount > 0 ? Math.round((usedCount / totalCount) * 100) : 0;

  return (
    <div className="recipe-card" onClick={onView}>
      {/* Image */}
      <div className="recipe-image-container">
        <img 
          src={recipe.image} 
          alt={recipe.title}
          className="recipe-image"
          loading="lazy"
        />
        
        {/* Save Button */}
        <button
          className={`save-btn ${isSaved ? 'saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave();
          }}
          aria-label={isSaved ? 'Unsave recipe' : 'Save recipe'}
        >
          {isSaved ? '❤️' : '🤍'}
        </button>

        {/* Match Badge */}
        <div className={`match-badge ${matchPercentage >= 70 ? 'high' : matchPercentage >= 40 ? 'medium' : 'low'}`}>
          {matchPercentage}% match
        </div>
      </div>

      {/* Content */}
      <div className="recipe-content">
        {/* Title */}
        <h3 className="recipe-title">{recipe.title}</h3>

        {/* Meta Info */}
        <div className="recipe-meta">
          {recipe.readyInMinutes && (
            <span className="meta-item">
              <span className="meta-icon">⏱️</span>
              {recipe.readyInMinutes} min
            </span>
          )}
          {recipe.servings && (
            <span className="meta-item">
              <span className="meta-icon">🍽️</span>
              {recipe.servings} servings
            </span>
          )}
          {recipe.aggregateLikes > 0 && (
            <span className="meta-item">
              <span className="meta-icon">❤️</span>
              {recipe.aggregateLikes}
            </span>
          )}
        </div>

        {/* Dietary Badges */}
        {getDietaryBadges().length > 0 && (
          <div className="dietary-badges">
            {getDietaryBadges().map((badge, index) => (
              <span key={index} className="dietary-badge">
                {badge.icon} {badge.text}
              </span>
            ))}
          </div>
        )}

        {/* Ingredients Match */}
        <div className="ingredients-match">
          <div className="match-bar">
            <div 
              className="match-bar-fill"
              style={{ width: `${matchPercentage}%` }}
            />
          </div>
          <div className="match-text">
            <span className="match-used">✓ {usedCount} ingredients</span>
            {missedCount > 0 && (
              <span className="match-missed">+ {missedCount} more needed</span>
            )}
          </div>
        </div>

        {/* Nutrition (if available) */}
        {recipe.nutrition && (
          <div className="nutrition-quick">
            <span className="nutrition-item">
              <strong>{Math.round(recipe.nutrition.calories)}</strong> cal
            </span>
            <span className="nutrition-item">
              <strong>{Math.round(recipe.nutrition.protein)}g</strong> protein
            </span>
            <span className="nutrition-item">
              <strong>{Math.round(recipe.nutrition.carbs)}g</strong> carbs
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="recipe-rating">
          <div 
            className="star-container"
            onMouseEnter={() => setShowRating(true)}
            onMouseLeave={() => setShowRating(false)}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                className={`star ${star <= (rating || 0) ? 'filled' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onRate(star);
                }}
                aria-label={`Rate ${star} stars`}
              >
                ⭐
              </button>
            ))}
          </div>
          {rating > 0 && !showRating && (
            <span className="rating-text">Your rating: {rating}/5</span>
          )}
        </div>

        {/* View Button */}
        <button className="view-recipe-btn">
          View Full Recipe →
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
