import React, { useState, useEffect, useRef } from 'react';
import '../styles/IngredientInput.css';

const COMMON_INGREDIENTS = [
  // Proteins
  'chicken', 'beef', 'pork', 'fish', 'salmon', 'shrimp', 'tofu', 'eggs', 'bacon',
  // Vegetables
  'tomato', 'onion', 'garlic', 'potato', 'carrot', 'broccoli', 'spinach', 
  'bell pepper', 'mushroom', 'zucchini', 'cucumber', 'lettuce', 'cabbage',
  // Grains & Pasta
  'rice', 'pasta', 'bread', 'noodles', 'quinoa', 'flour', 'oats',
  // Dairy
  'milk', 'cheese', 'butter', 'cream', 'yogurt', 'mozzarella', 'parmesan',
  // Pantry
  'olive oil', 'soy sauce', 'salt', 'pepper', 'sugar', 'honey', 'vinegar',
  // Spices & Herbs
  'basil', 'oregano', 'thyme', 'parsley', 'cilantro', 'ginger', 'cumin'
];

function IngredientInput({ ingredients, setIngredients, disabled }) {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputValue.trim().length > 0) {
      const filtered = COMMON_INGREDIENTS
        .filter(ing => 
          ing.toLowerCase().includes(inputValue.toLowerCase()) &&
          !ingredients.includes(ing)
        )
        .slice(0, 8);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [inputValue, ingredients]);

  const addIngredient = (ingredient) => {
    const cleaned = ingredient.trim().toLowerCase();
    if (cleaned && !ingredients.includes(cleaned)) {
      setIngredients([...ingredients, cleaned]);
      setInputValue('');
      setSuggestions([]);
      setShowSuggestions(false);
      inputRef.current?.focus();
    }
  };

  const removeIngredient = (ingredient) => {
    setIngredients(ingredients.filter(i => i !== ingredient));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      addIngredient(inputValue);
    }
  };

  const handleQuickAdd = (ingredient) => {
    addIngredient(ingredient);
  };

  const quickIngredients = COMMON_INGREDIENTS
    .filter(ing => !ingredients.includes(ing))
    .slice(0, 12);

  return (
    <div className="ingredient-input-section">
      <h3>🥘 Your Ingredients</h3>
      
      {/* Input Field */}
      <div className="input-wrapper">
        <div className="search-input-container">
          <span className="search-icon">🔍</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type an ingredient..."
            className="ingredient-input"
            disabled={disabled}
          />
          {inputValue && (
            <button
              className="clear-input-btn"
              onClick={() => setInputValue('')}
            >
              ✕
            </button>
          )}
        </div>
        
        <button
          onClick={() => addIngredient(inputValue)}
          className="add-btn"
          disabled={disabled || !inputValue.trim()}
        >
          + Add
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="suggestions-dropdown">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              className="suggestion-item"
              onClick={() => addIngredient(suggestion)}
            >
              <span className="suggestion-icon">🥗</span>
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Selected Ingredients */}
      {ingredients.length > 0 && (
        <div className="selected-ingredients">
          <div className="ingredients-header">
            <span className="ingredients-count">
              {ingredients.length} ingredient{ingredients.length !== 1 ? 's' : ''} selected
            </span>
            <button
              className="clear-all-btn"
              onClick={() => setIngredients([])}
              disabled={disabled}
            >
              Clear all
            </button>
          </div>
          
          <div className="ingredient-chips">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="ingredient-chip">
                <span className="chip-text">{ingredient}</span>
                <button
                  className="chip-remove"
                  onClick={() => removeIngredient(ingredient)}
                  disabled={disabled}
                  aria-label={`Remove ${ingredient}`}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Add Common Ingredients */}
      {ingredients.length === 0 && (
        <div className="quick-add-section">
          <p className="quick-add-title">Quick add common ingredients:</p>
          <div className="quick-add-chips">
            {quickIngredients.map((ingredient, index) => (
              <button
                key={index}
                className="quick-add-chip"
                onClick={() => handleQuickAdd(ingredient)}
                disabled={disabled}
              >
                + {ingredient}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default IngredientInput;
