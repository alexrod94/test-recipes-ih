const router = require("express").Router();

const Ingredient = require("../models/Ingredient.model");

router.get("/", async (req, res) => {
  try {
    const Ingredients = await Ingredient.find();
    res.status(200).json(Ingredients);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const Ingredient = await Ingredient.findById(req.params.id);
    res.status(200).json(Ingredient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const newIngredient = await Ingredient.create(req.body);
    res.status(200).json(newIngredient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const newIngredient = await Ingredient.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    res.status(200).json(newIngredient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Ingredient.findByIdAndDelete(req.params.id);
    res.status(200).json(deleted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
