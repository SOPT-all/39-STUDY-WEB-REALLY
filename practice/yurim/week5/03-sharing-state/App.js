import { useState } from "react";

export default function SyncedInputs() {
  const [text, setText] = useState("");

  function handleChange(event) {
    setText(event.target.value);
  }

  return (
    <section>
      <h1>Real:ly 같이 쓰는 MEMO</h1>

      <Input label="스장 MEMO" value={text} onChange={handleChange} />
      <Input label="동지s MEMO" value={text} onChange={handleChange} />
    </section>
  );
}

function Input({ label, value, onChange }) {
  return (
    <p>
      <label>
        {label} <input value={value} onChange={onChange} />
      </label>
    </p>
  );
}
