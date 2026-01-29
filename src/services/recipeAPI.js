// Spoonacular API Service
// Get your FREE API key at: https://spoonacular.com/food-api

const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY || 'YOUR_API_KEY_HERE';
const BASE_URL = 'https://api.spoonacular.com';

/**
 * Search recipes by ingredients
 * @param {string[]} ingredients - Array of ingredient names
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} Array of recipes
 */
export async function searchRecipesByIngredients(ingredients, filters = {}) {
  try {
    const ingredientString = ingredients.join(',');
    
    let url = `${BASE_URL}/recipes/findByIngredients?` +
      `apiKey=${API_KEY}&` +
      `ingredients=${encodeURIComponent(ingredientString)}&` +
      `number=20&` +
      `ranking=2&` + // Maximize used ingredients
      `ignorePantry=false`;

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    // Get detailed information for each recipe
    const detailedRecipes = await Promise.all(
      data.slice(0, 12).map(recipe => getRecipeDetails(recipe.id))
    );

    // Apply filters
    let filtered = detailedRecipes.filter(recipe => {
      if (!recipe) return false;
      
      // Diet filter
      if (filters.diet && recipe.diets) {
        if (!recipe.diets.includes(filters.diet.toLowerCase())) return false;
      }

      // Cuisine filter
      if (filters.cuisine && recipe.cuisines) {
        if (!recipe.cuisines.includes(filters.cuisine)) return false;
      }

      // Time filter
      if (filters.maxReadyTime && recipe.readyInMinutes) {
        if (recipe.readyInMinutes > filters.maxReadyTime) return false;
      }

      return true;
    });

    // Sort by user preference
    if (filters.sort === 'time') {
      filtered.sort((a, b) => (a.readyInMinutes || 0) - (b.readyInMinutes || 0));
    } else if (filters.sort === 'popularity') {
      filtered.sort((a, b) => (b.aggregateLikes || 0) - (a.aggregateLikes || 0));
    }

    return filtered;

  } catch (error) {
    console.error('Error fetching recipes:', error);
    throw error;
  }
}

/**
 * Get detailed recipe information
 * @param {number} recipeId - Recipe ID
 * @returns {Promise<object>} Recipe details
 */
export async function getRecipeDetails(recipeId) {
  try {
    const url = `${BASE_URL}/recipes/${recipeId}/information?` +
      `apiKey=${API_KEY}&` +
      `includeNutrition=true`;

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    
    // Format the data
    return {
      id: data.id,
      title: data.title,
      image: data.image,
      imageType: data.imageType,
      servings: data.servings,
      readyInMinutes: data.readyInMinutes,
      aggregateLikes: data.aggregateLikes,
      healthScore: data.healthScore,
      pricePerServing: data.pricePerServing,
      
      // Dietary info
      vegetarian: data.vegetarian,
      vegan: data.vegan,
      glutenFree: data.glutenFree,
      dairyFree: data.dairyFree,
      veryHealthy: data.veryHealthy,
      cheap: data.cheap,
      veryPopular: data.veryPopular,
      sustainable: data.sustainable,
      diets: data.diets,
      cuisines: data.cuisines,
      dishTypes: data.dishTypes,
      
      // Ingredients
      extendedIngredients: data.extendedIngredients?.map(ing => ({
        id: ing.id,
        name: ing.name,
        original: ing.original,
        amount: ing.amount,
        unit: ing.unit,
        image: `https://spoonacular.com/cdn/ingredients_100x100/${ing.image}`
      })) || [],
      
      usedIngredients: data.usedIngredients || [],
      missedIngredients: data.missedIngredients || [],
      unusedIngredients: data.unusedIngredients || [],
      
      // Instructions
      instructions: data.instructions,
      analyzedInstructions: data.analyzedInstructions,
      
      // Nutrition
      nutrition: data.nutrition ? {
        nutrients: data.nutrition.nutrients?.slice(0, 10).map(n => ({
          name: n.name,
          amount: Math.round(n.amount),
          unit: n.unit
        })) || [],
        calories: data.nutrition.nutrients?.find(n => n.name === 'Calories')?.amount || 0,
        protein: data.nutrition.nutrients?.find(n => n.name === 'Protein')?.amount || 0,
        fat: data.nutrition.nutrients?.find(n => n.name === 'Fat')?.amount || 0,
        carbs: data.nutrition.nutrients?.find(n => n.name === 'Carbohydrates')?.amount || 0
      } : null,
      
      // Source
      sourceUrl: data.sourceUrl,
      sourceName: data.sourceName,
      creditsText: data.creditsText,
      
      // Summary
      summary: data.summary
    };

  } catch (error) {
    console.error('Error fetching recipe details:', error);
    return null;
  }
}

/**
 * Get random recipes
 * @param {number} count - Number of recipes to fetch
 * @returns {Promise<Array>} Array of recipes
 */
export async function getRandomRecipes(count = 10) {
  try {
    const url = `${BASE_URL}/recipes/random?` +
      `apiKey=${API_KEY}&` +
      `number=${count}`;

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.recipes;

  } catch (error) {
    console.error('Error fetching random recipes:', error);
    throw error;
  }
}

/**
 * Search recipes by query
 * @param {string} query - Search query
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} Array of recipes
 */
export async function searchRecipesByQuery(query, filters = {}) {
  try {
    let url = `${BASE_URL}/recipes/complexSearch?` +
      `apiKey=${API_KEY}&` +
      `query=${encodeURIComponent(query)}&` +
      `number=20&` +
      `addRecipeInformation=true&` +
      `fillIngredients=true`;

    if (filters.diet) url += `&diet=${filters.diet}`;
    if (filters.cuisine) url += `&cuisine=${filters.cuisine}`;
    if (filters.maxReadyTime) url += `&maxReadyTime=${filters.maxReadyTime}`;

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.results;

  } catch (error) {
    console.error('Error searching recipes:', error);
    throw error;
  }
}
