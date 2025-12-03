import React, { useState } from "react";

export function RecipeCard({ recipe, onDelete }) {
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <article className="recipe-card">
      <div className="recipe-header">
        <div>
          <h3>{recipe.name}</h3>
          <p className="time">Prep: {recipe.prepTime} • Cook: {recipe.cookTime}</p>
        </div>

        <div className="pill-group">
          <span className="badge">{recipe.category}</span>

          <button
            className="icon-button"
            onClick={() => onDelete(recipe.id)}
          >
            ✕
          </button>
        </div>
      </div>

      <h4>Ingredients</h4>
      <ul className="ingredients">
        {recipe.ingredients.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <button
        className="secondary-button"
        onClick={() => setShowInstructions((prev) => !prev)}
      >
        {showInstructions ? "Hide steps" : "Show steps"}
      </button>

      {showInstructions && (
        <ol className="instructions">
          {recipe.instructions.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      )}
    </article>
  );
}
