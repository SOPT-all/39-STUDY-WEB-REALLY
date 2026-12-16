import { useEffect, useRef } from "react";

export default function MyInput({ value, onChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={onChange}
    />
  );
}
