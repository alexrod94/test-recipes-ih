import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import AllRecipes from "./pages/AllRecipes";
import SingleRecipe from "./pages/SingleRecipe";
import CreateRecipe from "./pages/CreateRecipe";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<AllRecipes />} path="/"></Route>
        <Route element={<CreateRecipe />} path="/create-recipe"></Route>
        <Route element={<SingleRecipe />} path="/:id"></Route>
      </Routes>
    </div>
  );
}

export default App;
