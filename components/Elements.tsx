"use client";

import React, { useState } from "react";

export default function Elements({ data }: { data: any }) {
  const [initalVal, setValue] = useState(10);

  return (
    <ul>
      {data.slice(0, initalVal).map((item: any) => (
        <li key={item.id}>
          #{item.id} -{item.title}
        </li>
      ))}

      <button
        onClick={() => {
          setValue((old) => old + 10);
        }}
      >
        view more
      </button>
    </ul>
  );
}
