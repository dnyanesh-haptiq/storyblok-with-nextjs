import Elements from "@/components/Elements";
import React from "react";

export default async function page() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await response.json();

  return (
    <div>
      <Elements data={data} />
    </div>
  );
}
