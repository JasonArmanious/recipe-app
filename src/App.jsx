import React, { useState } from "react";
import { recipes as initialRecipes } from "./data/recipes";
import { CategoryFilter } from "./components/CategoryFilter";
import { RecipeList } from "./components/RecipeList";
import { AddRecipeForm } from "./components/AddRecipeForm";

function App() {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Snack"];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleAddRecipe = (newRecipe) => {
    setRecipes((prev) => [
      ...prev,
      {
        ...newRecipe,
        id: Date.now()
      }
    ]);
  };

  const handleDeleteRecipe = (id) => {
    setRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      selectedCategory === "All" || recipe.category === selectedCategory;
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <div className="app-shell">
        <header className="header">
          <h1>MacroMate</h1>
          <p className="subtitle">
            Track your meals with a clean React interface — built for CSC 436.
          </p>
        </header>

        <section className="controls">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />

          <div className="search-wrapper">
            <label htmlFor="search">Search food:</label>
            <input
              id="search"
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Type a name, like 'salmon'..."
            />
          </div>
        </section>

        <section className="layout">
          <div className="left-column">
            <AddRecipeForm onAddRecipe={handleAddRecipe} />
          </div>
          <div className="right-column">
            <RecipeList recipes={filteredRecipes} onDeleteRecipe={handleDeleteRecipe} />
          </div>
        </section>

        <footer className="footer">
          <p>
            Built with React functional components, <code>useState</code>, props, and
            event handling for CSC 436.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
