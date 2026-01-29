import React, { useEffect, useRef } from 'react';
import '../styles/RecipeModal.css';

function RecipeModal({ recipe, isSaved, rating, onClose, onToggleSave, onRate }) {
  const modalRef = useRef(null);

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    // Focus on modal for accessibility
    modalRef.current?.focus();

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getInstructions = () => {
    if (recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0) {
      return recipe.analyzedInstructions[0].steps.map(step => ({
        number: step.number,
        text: step.step
      }));
    } else if (recipe.instructions) {
      // Parse HTML instructions or return as is
      return [{ number: 1, text: recipe.instructions.replace(/<[^>]*>/g, '') }];
    }
    return [];
  };

  const instructions = getInstructions();

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content" ref={modalRef} tabIndex="-1">
        {/* Close Button */}
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Header */}
        <div className="modal-header">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="modal-image"
          />
          <div className="modal-header-overlay">
            <h2 className="modal-title">{recipe.title}</h2>
            <div className="modal-actions">
              <button
                className={`modal-save-btn ${isSaved ? 'saved' : ''}`}
                onClick={onToggleSave}
              >
                {isSaved ? '❤️ Saved' : '🤍 Save'}
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Meta Information */}
          <div className="modal-meta">
            {recipe.readyInMinutes && (
              <div className="meta-card">
                <span className="meta-icon">⏱️</span>
                <div>
                  <div className="meta-value">{recipe.readyInMinutes}</div>
                  <div className="meta-label">minutes</div>
                </div>
              </div>
            )}
            {recipe.servings && (
              <div className="meta-card">
                <span className="meta-icon">🍽️</span>
                <div>
                  <div className="meta-value">{recipe.servings}</div>
                  <div className="meta-label">servings</div>
                </div>
              </div>
            )}
            {recipe.aggregateLikes > 0 && (
              <div className="meta-card">
                <span className="meta-icon">❤️</span>
                <div>
                  <div className="meta-value">{recipe.aggregateLikes}</div>
                  <div className="meta-label">likes</div>
                </div>
              </div>
            )}
            {recipe.healthScore && (
              <div className="meta-card">
                <span className="meta-icon">💚</span>
                <div>
                  <div className="meta-value">{recipe.healthScore}</div>
                  <div className="meta-label">health score</div>
                </div>
              </div>
            )}
          </div>

          {/* Dietary & Cuisine Tags */}
          <div className="modal-tags">
            {recipe.vegetarian && <span className="tag">🌱 Vegetarian</span>}
            {recipe.vegan && <span className="tag">🥬 Vegan</span>}
            {recipe.glutenFree && <span className="tag">🌾 Gluten Free</span>}
            {recipe.dairyFree && <span className="tag">🥛 Dairy Free</span>}
            {recipe.veryHealthy && <span className="tag">💚 Very Healthy</span>}
            {recipe.cheap && <span className="tag">💰 Budget Friendly</span>}
            {recipe.cuisines?.map((cuisine, i) => (
              <span key={i} className="tag">{cuisine}</span>
            ))}
          </div>

          {/* Rating */}
          <div className="modal-rating-section">
            <p className="section-label">Rate this recipe:</p>
            <div className="star-rating-large">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className={`star-large ${star <= (rating || 0) ? 'filled' : ''}`}
                  onClick={() => onRate(star)}
                >
                  ⭐
                </button>
              ))}
            </div>
            {rating > 0 && <p className="rating-note">You rated this {rating}/5 stars</p>}
          </div>

          {/* Summary */}
          {recipe.summary && (
            <div className="modal-section">
              <h3 className="section-title">📖 About</h3>
              <p 
                className="recipe-summary"
                dangerouslySetInnerHTML={{ 
                  __html: recipe.summary.replace(/<a [^>]*>/g, '').replace(/<\/a>/g, '') 
                }}
              />
            </div>
          )}

          {/* Ingredients */}
          <div className="modal-section">
            <h3 className="section-title">🥘 Ingredients</h3>
            <div className="ingredients-list">
              {recipe.extendedIngredients?.map((ingredient, index) => (
                <div key={index} className="ingredient-item">
                  <span className="ingredient-bullet">•</span>
                  <span className="ingredient-text">{ingredient.original}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          {instructions.length > 0 && (
            <div className="modal-section">
              <h3 className="section-title">👨‍🍳 Instructions</h3>
              <ol className="instructions-list">
                {instructions.map((step, index) => (
                  <li key={index} className="instruction-step">
                    <div className="step-number">{step.number}</div>
                    <div className="step-text">{step.text}</div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Nutrition */}
          {recipe.nutrition && (
            <div className="modal-section">
              <h3 className="section-title">📊 Nutrition (per serving)</h3>
              <div className="nutrition-grid">
                <div className="nutrition-card">
                  <div className="nutrition-value">{Math.round(recipe.nutrition.calories)}</div>
                  <div className="nutrition-label">Calories</div>
                </div>
                <div className="nutrition-card">
                  <div className="nutrition-value">{Math.round(recipe.nutrition.protein)}g</div>
                  <div className="nutrition-label">Protein</div>
                </div>
                <div className="nutrition-card">
                  <div className="nutrition-value">{Math.round(recipe.nutrition.carbs)}g</div>
                  <div className="nutrition-label">Carbs</div>
                </div>
                <div className="nutrition-card">
                  <div className="nutrition-value">{Math.round(recipe.nutrition.fat)}g</div>
                  <div className="nutrition-label">Fat</div>
                </div>
              </div>
              
              {recipe.nutrition.nutrients && recipe.nutrition.nutrients.length > 4 && (
                <div className="nutrition-details">
                  {recipe.nutrition.nutrients.slice(4, 10).map((nutrient, index) => (
                    <div key={index} className="nutrient-row">
                      <span className="nutrient-name">{nutrient.name}</span>
                      <span className="nutrient-amount">
                        {nutrient.amount}{nutrient.unit}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Source Link */}
          {recipe.sourceUrl && (
            <div className="modal-section">
              <a 
                href={recipe.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="source-link"
              >
                🔗 View Original Recipe
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;
