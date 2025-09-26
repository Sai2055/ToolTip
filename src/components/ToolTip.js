import { useState } from "react";
export default function ToolTip() {
  const [isHover, setIsHover] = useState(null);
  const data = [
    { emoji: "🏠", label: "Home" },
    { emoji: "📧", label: "Email" },
    { emoji: "⚙️", label: "Settings" },
  ];

  function handleMouseDown() {
    setIsHover(null);
  }
  function handleMouseEnter(indexToHover) {
    setIsHover(indexToHover);
  }
  return (
    <div className="flex justify-center items-center h-screen">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col gap-3 p-4 items-center ">
          {index === isHover && (
            <span className="bg-black px-3 py-1 text-white rounded-md">
              {item.label}
            </span>
          )}
          <span
            className="text-4xl"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseDown(index)}
          >
            {item.emoji}
          </span>
        </div>
      ))}
    </div>
  );
}
