import { useState } from "react";

export default function Picture() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={isActive ? "background" : "background background--active"}
      onClick={() => setIsActive(false)}
    >
      <img
        className={isActive ? "picture picture--active" : "picture"}
        alt="Rainbow houses in Kampung Pelangi, Indonesia"
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
        onClick={(e) => {
          e.stopPropagation();
          setIsActive(true);
        }}
      />
    </div>
  );
}
