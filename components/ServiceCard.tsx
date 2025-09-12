import React from "react";

export default function ServiceCard({ data }: { data: any }) {
  const content = data.content.blocks[0];

  return (
    <div className="p-5 shadow rounded-lg cursor-pointer hover:shadow-xl transition-all duration-200 ease-in-out">
      <h1 className="font-bold text-xl mb-3">{content.title}</h1>
      <p className="text-gray-600">{content.description}</p>
    </div>
  );
}
