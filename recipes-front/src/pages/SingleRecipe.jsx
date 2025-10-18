import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import LoopCard from "../components/LoopCard";
import { Blockquote, Grid, Card, Text, Button } from "@radix-ui/themes";

function SingleRecipe() {
  const [recipe, setRecipe] = useState({});
  const [error, setError] = useState("");

  const { id } = useParams();

  useEffect(() => {
    getRecipe();
  }, []);

  const getRecipe = async () => {
    try {
      const res = await fetch(`http://localhost:5005/api/recipe/${id}`);
      console.log(res);
      const data = await res.json();
      setRecipe(data);
    } catch (err) {
      setError(err);
    }
  };
  return (
    <div>
      <h1>Recipe: {recipe.name}</h1>
      {error.length > 0 && <Blockquote>{error}</Blockquote>}
      <Text as="div" size="2" weight="bold">
        {recipe.name}
      </Text>
      <Text as="div" size="2" color="gray">
        Calories: {recipe.calories}
      </Text>
      <Text as="div" size="2" color="gray">
        Cooking time: {recipe.cookingTime}
      </Text>
      <Grid columns="3" gap="3" rows="repeat(2, 64px)" width="auto">
        {recipe.ingredients &&
          recipe.ingredients.map((ingredient) => {
            return (
              <LoopCard key={ingredient._id} object={ingredient}></LoopCard>
            );
          })}
      </Grid>
      <Button>
        <Link to="/">Go back to list</Link>
      </Button>
    </div>
  );
}

export default SingleRecipe;
