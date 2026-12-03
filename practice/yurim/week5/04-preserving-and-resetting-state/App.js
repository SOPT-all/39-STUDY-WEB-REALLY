import { useState } from "react";

export default function App() {
  const [showHint, setShowHint] = useState(false);

  return (
    <section>
      <h1>Hwang's 아티클 초안</h1>

      {showHint && (
        <p>
          <i>HINT? 이번 주에 헷갈렸던 개념부터 적어보세yo</i>
        </p>
      )}

      <Form />

      <button
        type="button"
        onClick={() => setShowHint((prevShowHint) => !prevShowHint)}
      >
        {showHint ? "HINT 숨기기" : "HINT 보기"}
      </button>
    </section>
  );
}

function Form() {
  const [text, setText] = useState("");

  return (
    <p>
      <label>
        초안{" "}
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </label>
    </p>
  );
}
