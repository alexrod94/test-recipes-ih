import React, { useState, useEffect } from "react";
import * as Label from "@radix-ui/react-label";
import * as Select from "@radix-ui/react-select";

export default function CreateRecipe() {
  const [ingredients, setIngredients] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    ingredients: "",
    calories: "",
    cookingTime: "",
    recipeType: "normal",
  });

  useEffect(() => {
    getIngredients();
  }, []);

  const getIngredients = async () => {
    const res = await fetch("http://localhost:5005/api/ingredient");
    const data = await res.json();
    setIngredients(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, recipeType: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipe = {
      ...formData,
      ingredients: formData.ingredients
        .split(",")
        .map((i) => i.trim())
        .filter(Boolean),
      calories: Number(formData.calories),
    };
    console.log("Recipe submitted:", recipe);
    // TODO: send `recipe` to your backend API or MongoDB
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-2xl shadow-lg bg-white">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800">
        Create a Recipe
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label.Root
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Recipe Name
          </Label.Root>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          {ingredients.length > 0 &&
            ingredients.map((ingredient) => {
              return (
                <>
                  <label htmlFor={ingredient.name}>{ingredient.name}</label>
                  <input
                    type="checkbox"
                    id={ingredient.name}
                    name={ingredient.name}
                  />
                </>
              );
            })}
        </div>

        <div>
          <Label.Root
            htmlFor="calories"
            className="block text-sm font-medium text-gray-700"
          >
            Calories
          </Label.Root>
          <input
            id="calories"
            name="calories"
            type="number"
            value={formData.calories}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          <Label.Root
            htmlFor="cookingTime"
            className="block text-sm font-medium text-gray-700"
          >
            Cooking Time
          </Label.Root>
          <input
            id="cookingTime"
            name="cookingTime"
            type="text"
            value={formData.cookingTime}
            onChange={handleChange}
            className="w-full mt-1 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          <Label.Root className="block text-sm font-medium text-gray-700 mb-1">
            Recipe Type
          </Label.Root>
          <Select.Root
            value={formData.recipeType}
            onValueChange={handleSelectChange}
          >
            <Select.Trigger
              className="inline-flex items-center justify-between w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Recipe Type"
            >
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Content className="bg-white border border-gray-200 rounded-md shadow-md">
              {["vegan", "paleo", "carnivore", "gluten free", "normal"].map(
                (type) => (
                  <Select.Item
                    key={type}
                    value={type}
                    className="p-2 hover:bg-indigo-100 cursor-pointer"
                  >
                    {type}
                  </Select.Item>
                )
              )}
            </Select.Content>
          </Select.Root>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-md transition-colors"
        >
          Save Recipe
        </button>
      </form>
    </div>
  );
}
