import { useState } from "react";

export default function Picture() {
  const [isBgActive, setIsBgActive] = useState(true);

  return (
    <div
      className={`background ${isBgActive ? "background--active" : ""}`}
      onClick={() => setIsBgActive(true)}
    >
      <img
        className={`picture ${isBgActive ? "" : "picture--active"}`}
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
        onClick={(e) => {
          e.stopPropagation();
          setIsBgActive(false);
        }}
      />
    </div>
  );
}
