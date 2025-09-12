import React from "react";

export default function Cards({ blok }) {
  console.log({ blok });
  return (
    <div>
      <h1>{blok.title}</h1>
      <p>{blok.description}</p>
    </div>
  );
}
