import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LoopCard from "../components/LoopCard";
import { Blockquote, Grid } from "@radix-ui/themes";

function AllRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getRecipes();
  }, []);

  const getRecipes = async () => {
    try {
      const res = await fetch("http://localhost:5005/api/recipe");
      console.log(res);
      const data = await res.json();
      setRecipes(data);
    } catch (err) {
      setError(err);
    }
  };
  return (
    <div>
      <h1>All recipes</h1>
      {error.length > 0 && <Blockquote>{error}</Blockquote>}
      <Grid columns="3" gap="3" rows="repeat(2, 64px)" width="auto">
        {recipes.map((recipe) => {
          return <LoopCard key={recipe._id} object={recipe} hasLink></LoopCard>;
        })}
      </Grid>
    </div>
  );
}

export default AllRecipes;
