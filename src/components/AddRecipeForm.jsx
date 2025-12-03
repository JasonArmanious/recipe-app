import React, { useState } from "react";

const defaultFormState = {
  name: "",
  category: "Dinner",
  prepTime: "",
  cookTime: "",
  ingredientsText: "",
  instructionsText: ""
};

export function AddRecipeForm({ onAddRecipe }) {
  const [form, setForm] = useState(defaultFormState);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = form.name.trim();
    if (!trimmedName) return;

    const ingredients = form.ingredientsText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const instructions = form.instructionsText
      .split("\n")
      .map((step) => step.trim())
      .filter(Boolean);

    const newRecipe = {
      name: trimmedName,
      category: form.category,
      prepTime: form.prepTime || "—",
      cookTime: form.cookTime || "—",
      ingredients: ingredients.length ? ingredients : ["No ingredients listed."],
      instructions: instructions.length
        ? instructions
        : ["No instructions provided."]
    };

    onAddRecipe(newRecipe);
    setForm(defaultFormState);
  };

  return (
    <section className="add-card">
      <h2>Add food</h2>
      <p className="add-hint">Quickly log a meal or snack.</p>

      <form className="add-form" onSubmit={handleSubmit}>
        <div className="field-row">
          <div className="field">
            <label>Name *</label>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Grilled chicken bowl"
              required
            />
          </div>

          <div className="field">
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
              <option>Snack</option>
              <option>Dessert</option>
            </select>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Prep time</label>
            <input
              name="prepTime"
              type="text"
              value={form.prepTime}
              onChange={handleChange}
              placeholder="10 min"
            />
          </div>

          <div className="field">
            <label>Cook time</label>
            <input
              name="cookTime"
              type="text"
              value={form.cookTime}
              onChange={handleChange}
              placeholder="20 min"
            />
          </div>
        </div>

        <div className="field">
          <label>Ingredients (comma separated)</label>
          <textarea
            name="ingredientsText"
            rows={3}
            value={form.ingredientsText}
            onChange={handleChange}
            placeholder="Chicken, rice, olive oil"
          />
        </div>

        <div className="field">
          <label>Instructions (one per line)</label>
          <textarea
            name="instructionsText"
            rows={4}
            value={form.instructionsText}
            onChange={handleChange}
            placeholder={"Season chicken\nCook on medium heat\nServe hot"}
          />
        </div>

        <button className="primary-button">Add food</button>
      </form>
    </section>
  );
}
