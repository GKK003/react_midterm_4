"use client";
import Image from "next/image";

import Copy from "@/public/Shape (9).png";
import { useState } from "react";

type Options = {
  upperCase: boolean;
  lowerCase: boolean;
  number: boolean;
  symbol: boolean;
};

export default function Home() {
  const [value, setValue] = useState<number>(10);
  const [password, setPassword] = useState<string>("");

  const [options, setOptions] = useState<Options>({
    upperCase: true,
    lowerCase: true,
    number: true,
    symbol: false,
  });

  type Strength = {
    text: "Too Weak" | "Weak" | "Medium" | "Strong";
    box: number;
    color: string;
  };

  const getStrength = (): Strength => {
    const count =
      (options.upperCase ? 1 : 0) +
      (options.lowerCase ? 1 : 0) +
      (options.number ? 1 : 0) +
      (options.symbol ? 1 : 0);
    if (count <= 1) return { text: "Too Weak", box: 1, color: "#F64A4A" };

    if (count === 2) return { text: "Weak", box: 2, color: "#FB7C58" };

    if (count === 3) return { text: "Medium", box: 3, color: "#F8CD65" };

    return { text: "Strong", box: 4, color: "#A4FFAF" };
  };

  const strength = getStrength();
  const generatePassword = () => {
    let chars = "";

    if (options.upperCase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (options.lowerCase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (options.number) chars += "0123456789";
    if (options.symbol) chars += "!@#$%^&*()_+";

    if (!chars) return;

    let result = "";
    for (let i = 0; i < value; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      result += chars[randomIndex];
    }

    setPassword(result);
  };

  return (
    <div className="min-h-screen  flex items-center justify-center">
      <div className="w-[420px] flex flex-col gap-5">
        <h1 className="text-center text-[#817D92]">Password Generator</h1>

        <div className="bg-[#24232C] flex justify-between items-center px-4 h-[60px]">
          <p className="text-white">{password || "P4$5W0rD!"}</p>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(password);
                alert("Copied to clip");
              } catch (error) {
                console.log("error");
              }
            }}
            className="text-[#A4FFAF]"
          >
            <Image src={Copy} alt="copy" />
          </button>
        </div>

        <div className="bg-[#24232C] p-6 flex flex-col gap-6 text-white">
          <div className="flex justify-between">
            <p>Character Length</p>
            <p className="text-[#A4FFAF] text-xl">{value}</p>
          </div>

          <input
            type="range"
            min={4}
            max={20}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full accent-[#A4FFAF]"
          />

          <div className="flex flex-col gap-3">
            {[
              { check: "upperCase", label: "Include Uppercase Letters" },
              { check: "lowerCase", label: "Include Lowercase Letters" },
              { check: "number", label: "Include Numbers" },
              { check: "symbol", label: "Include Symbols" },
            ].map((el) => (
              <label key={el.check} className="flex gap-3 items-center">
                <input
                  type="checkbox"
                  checked={options[el.check as keyof Options]}
                  onChange={(e) =>
                    setOptions({
                      ...options,
                      [el.check]: e.target.checked,
                    })
                  }
                  className="accent-[#A4FFAF] w-4 h-4"
                />
                {el.label}
              </label>
            ))}
          </div>

          <div className="bg-[#18171F] p-4 flex justify-between items-center">
            <p className="text-gray-400 uppercase">Strength</p>

            <div className="flex items-center gap-3">
              <p className="uppercase font-bold">{strength.text}</p>

              <div className="flex gap-1">
                {[1, 2, 3, 4].map((el) => (
                  <div
                    key={el}
                    className="w-2 h-6"
                    style={{
                      backgroundColor:
                        el <= strength.box ? strength.color : "transparent",
                      border: el <= strength.box ? "none" : "1px solid #666",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generatePassword}
            className="bg-[#A4FFAF] text-black h-[60px] font-bold flex items-center justify-center gap-2 hover:opacity-90"
          >
            GENERATE →
          </button>
        </div>
      </div>
    </div>
  );
}
