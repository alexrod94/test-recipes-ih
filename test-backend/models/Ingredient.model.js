const { Schema, model } = require("mongoose");

// TODO: Please make sure you edit the User model to whatever makes sense in this case
const ingredientSchema = new Schema(
  {
    name: String,
    calories: Number,
    category: {
      type: String,
      enum: ["produce", "dairy", "poultry", "seafood", "bakery"],
    },
  },
  {
    // this second object adds extra properties: `createdAt` and `updatedAt`
    timestamps: true,
  }
);

const Ingredient = model("Ingredient", ingredientSchema);

module.exports = Ingredient;
