import { useState } from "react";
import "./styles.css";

export default function Picture() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={isActive ? "background" : "background background--active"}
      onClick={() => setIsActive(false)}
    >
      <img
        className={isActive ? "picture picture--active" : "picture"}
        src="https://react.dev/images/docs/scientists/5qwVYb1.jpeg"
        alt="인도네시아 캄풍 펠랑기의 무지개색 집들"
        onClick={(event) => {
          event.stopPropagation();
          setIsActive(true);
        }}
      />
    </div>
  );
}
