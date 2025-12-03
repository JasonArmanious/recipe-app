import React from "react";
import { RecipeCard } from "./RecipeCard";

export function RecipeList({ recipes }) {
  if (recipes.length === 0) {
    return <p className="empty-state">No recipes match your filters.</p>;
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}