import React from "react";
import Card from './Card.js';

function Home() {
  const arr = [
    { name: "Apple", color: "red" },
    { name: "Banana", color: "yellow" },
    { name: "Cherry", color: "red" }
  ];

  return (
    <div>
      {arr.map((i, index) => (
        <Card key={index} name={i.name} color={i.color} />
      ))}
    </div>
  );
}

export default Home
