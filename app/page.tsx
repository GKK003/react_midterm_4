"use client";

import { useState } from "react";

function Home() {
  const [value, setValue] = useState(10);

  return (
    <div className="flex flex-col w-[400px]  justify-start items-center gap-5">
      <h1 className="text-[#817D92]">Password Generator</h1>
      <input type="text" className="bg-[#24232C] w-full h-[40px]" />
      <div className="w-full bg-[#24232C] p-7 flex flex-col gap-7">
        <div className="flex justify-between">
          <p>Character Length</p>
          <p>{value}</p>
        </div>
        <input
          type="range"
          value={value}
          min={0}
          max={20}
          onChange={(e) => {
            setValue(Number(e.target.value));
          }}
          className="w-full accent-[#A4FFAF]"
        />
        <div className="flex flex-col gap-2">
          <div className="flex gap-1 items-center">
            <input type="checkbox" className="accent-[#A4FFAF] w-4 h-4" />
            <label>Include Uppercase Letters</label>
          </div>
          <div className="flex gap-1 items-center">
            <input type="checkbox" className="accent-[#A4FFAF] w-4 h-4" />
            <label>Include Lowercase Letters</label>
          </div>
          <div className="flex gap-1 items-center">
            <input type="checkbox" className="accent-[#A4FFAF] w-4 h-4" />
            <label>Include Numbers</label>
          </div>
          <div className="flex gap-1 items-center ">
            <input type="checkbox" className="accent-[#A4FFAF] w-4 h-4" />
            <label>Include Symbols</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
