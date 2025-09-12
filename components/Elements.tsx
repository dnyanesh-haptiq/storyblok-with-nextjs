"use client";

import React, { useEffect, useState } from "react";

export default function Elements({ data }) {
  const [isEnable, setEnable] = useState(false);
  const [initalVal, setValue] = useState(10);

  useEffect(() => {}, []);

  return (
    <ul>
      {data.slice(0, initalVal).map((item: any) => (
        <li key={item.id}>
          #{item.id} -{item.title}
        </li>
      ))}

      <button
        onClick={() => {
          setEnable(true);
          setValue((old) => old + 10);
        }}
      >
        view more
      </button>
    </ul>
  );
}
