"use client";

import { About as AboutProps } from "@/.storyblok/types/286949511373901/storyblok-components";
import React, { useEffect, useRef, useState } from "react";

export default function About({ blok }: { blok: AboutProps }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isButtonVisible, setButtonVisible] = useState(false);

  const divElementRef = useRef<HTMLDivElement>(null);

  const resizeFunction = () => {
    const height = divElementRef?.current?.scrollHeight || 0;
    setButtonVisible(height > 300);
  };

  useEffect(() => {
    window.addEventListener("resize", resizeFunction);

    return () => {
      window.removeEventListener("resize", resizeFunction);
    };
  }, [divElementRef]);

  return (
    <div className="max-w-[768px] md:max-w-[1348px] mx-auto p-4 md:p-8">
      <div className="px-6 py-4 bg-white border-2 border-[#DAE4E9] rounded-lg space-y-2 shadow-[#8596C340] shadow-xl/20">
        <div
          ref={divElementRef}
          className={`${isExpanded ? "max-h-full" : "max-h-[300px]"} overflow-hidden`}
        >
          <h2 className="font-bold text-2xl">{blok.heading}</h2>
          <p className="text-lg">{blok.description}</p>
        </div>

        {isButtonVisible && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center text-[#0066CC] font-semibold cursor-pointer capitalize mx-auto"
          >
            {isExpanded ? "view less" : "View more"}
          </button>
        )}
      </div>
    </div>
  );
}
