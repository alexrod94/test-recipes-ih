import React from "react";
import { Card, Text } from "@radix-ui/themes";
import { Link } from "react-router-dom";

function LoopCard({ object, hasLink }) {
  return (
    <Card key={object.id}>
      <Text as="div" size="2" weight="bold">
        <Link to={`/${object._id}`}>{object.name}</Link>
      </Text>
      <Text as="div" size="2" color="gray">
        {object.calories}
      </Text>
    </Card>
  );
}

export default LoopCard;
