import React, { useState, useEffect } from 'react';
import IngredientInput from './components/IngredientInput';
import ImageUpload from './components/ImageUpload';
import FilterPanel from './components/FilterPanel';
import RecipeGrid from './components/RecipeGrid';
import SavedRecipes from './components/SavedRecipes';
import RecipeModal from './components/RecipeModal';
import { searchRecipesByIngredients, getRecipeDetails } from './services/recipeAPI';
import { detectIngredientsFromImage } from './services/aiService';
import './App.css';

function App() {
  // State Management
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [ratings, setRatings] = useState({});
  const [view, setView] = useState('search'); // 'search' or 'saved'
  
  // Filters
  const [filters, setFilters] = useState({
    diet: '',
    cuisine: '',
    maxReadyTime: 60,
    minCalories: 0,
    maxCalories: 2000,
    sort: 'relevance'
  });

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('savedRecipes');
    const userRatings = localStorage.getItem('ratings');
    if (saved) setSavedRecipes(JSON.parse(saved));
    if (userRatings) setRatings(JSON.parse(userRatings));
  }, []);

  // Search recipes with API
  const handleSearchRecipes = async () => {
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const results = await searchRecipesByIngredients(ingredients, filters);
      setRecipes(results);
      
      if (results.length === 0) {
        setError('No recipes found. Try different ingredients or adjust filters.');
      }
    } catch (err) {
      setError('Failed to fetch recipes. Please check your API key or try again.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle image upload
  const handleImageUpload = async (imageFile) => {
    setLoading(true);
    setError(null);

    try {
      const detectedIngredients = await detectIngredientsFromImage(imageFile);
      
      if (detectedIngredients.length > 0) {
        const newIngredients = [...new Set([...ingredients, ...detectedIngredients])];
        setIngredients(newIngredients);
      } else {
        setError('No ingredients detected. Please try a clearer image.');
      }
    } catch (err) {
      setError('Failed to analyze image. Please try again.');
      console.error('Image detection error:', err);
    } finally {
      setLoading(false);
    }
  };

  // View recipe details
  const handleViewRecipe = async (recipeId) => {
    setLoading(true);
    try {
      const details = await getRecipeDetails(recipeId);
      setSelectedRecipe(details);
    } catch (err) {
      setError('Failed to load recipe details.');
    } finally {
      setLoading(false);
    }
  };

  // Save/unsave recipe
  const handleToggleSave = (recipe) => {
    const isSaved = savedRecipes.some(r => r.id === recipe.id);
    let updated;
    
    if (isSaved) {
      updated = savedRecipes.filter(r => r.id !== recipe.id);
    } else {
      updated = [...savedRecipes, recipe];
    }
    
    setSavedRecipes(updated);
    localStorage.setItem('savedRecipes', JSON.stringify(updated));
  };

  // Rate recipe
  const handleRateRecipe = (recipeId, rating) => {
    const updated = { ...ratings, [recipeId]: rating };
    setRatings(updated);
    localStorage.setItem('ratings', JSON.stringify(updated));
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>🍳 Smart Recipe Generator</h1>
          <p>AI-powered recipe suggestions from your ingredients</p>
        </div>
        
        <nav className="header-nav">
          <button 
            className={view === 'search' ? 'active' : ''}
            onClick={() => setView('search')}
          >
            🔍 Search Recipes
          </button>
          <button 
            className={view === 'saved' ? 'active' : ''}
            onClick={() => setView('saved')}
          >
            ❤️ Saved ({savedRecipes.length})
          </button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'search' ? (
          <>
            {/* Input Section */}
            <section className="input-section">
              <div className="input-container">
                {/* Image Upload */}
                <ImageUpload 
                  onImageUpload={handleImageUpload}
                  disabled={loading}
                />

                {/* Ingredient Input */}
                <IngredientInput
                  ingredients={ingredients}
                  setIngredients={setIngredients}
                  disabled={loading}
                />

                {/* Filters */}
                <FilterPanel
                  filters={filters}
                  setFilters={setFilters}
                />

                {/* Search Button */}
                <button
                  className="search-btn"
                  onClick={handleSearchRecipes}
                  disabled={loading || ingredients.length === 0}
                >
                  {loading ? (
                    <>
                      <span className="spinner-small"></span>
                      Searching...
                    </>
                  ) : (
                    <>
                      🔍 Find Recipes ({ingredients.length} ingredients)
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Error Message */}
            {error && (
              <div className="error-message">
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Results Section */}
            <section className="results-section">
              {loading && !error && (
                <div className="loading-state">
                  <div className="spinner"></div>
                  <p>Finding delicious recipes...</p>
                </div>
              )}

              {!loading && recipes.length === 0 && !error && ingredients.length > 0 && (
                <div className="empty-state">
                  <div className="empty-icon">🍽️</div>
                  <h3>No results yet</h3>
                  <p>Click "Find Recipes" to start searching</p>
                </div>
              )}

              {!loading && recipes.length === 0 && !error && ingredients.length === 0 && (
                <div className="welcome-state">
                  <div className="welcome-icon">👨‍🍳</div>
                  <h2>Welcome to Smart Recipe Generator!</h2>
                  <p>Add ingredients or upload a photo to get started</p>
                  <div className="feature-list">
                    <div className="feature">📸 Upload ingredient photos</div>
                    <div className="feature">🤖 AI-powered recognition</div>
                    <div className="feature">🍽️ Real recipe database</div>
                    <div className="feature">💚 Save your favorites</div>
                  </div>
                </div>
              )}

              {!loading && recipes.length > 0 && (
                <RecipeGrid
                  recipes={recipes}
                  savedRecipes={savedRecipes}
                  ratings={ratings}
                  onViewRecipe={handleViewRecipe}
                  onToggleSave={handleToggleSave}
                  onRate={handleRateRecipe}
                />
              )}
            </section>
          </>
        ) : (
          <SavedRecipes
            recipes={savedRecipes}
            ratings={ratings}
            onViewRecipe={handleViewRecipe}
            onToggleSave={handleToggleSave}
            onRate={handleRateRecipe}
          />
        )}
      </main>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          isSaved={savedRecipes.some(r => r.id === selectedRecipe.id)}
          rating={ratings[selectedRecipe.id]}
          onClose={() => setSelectedRecipe(null)}
          onToggleSave={handleToggleSave}
          onRate={handleRateRecipe}
        />
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>Powered by Spoonacular API & Clarifai AI</p>
        <p>© 2025 Smart Recipe Generator</p>
      </footer>
    </div>
  );
}

export default App;
