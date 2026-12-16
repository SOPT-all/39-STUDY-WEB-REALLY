import { useRef } from "react";
import SearchButton from "./SearchButton.js";
import SearchInput from "./SearchInput.js";

export default function Page() {
  const inputRef = useRef(null);

  return (
    <>
      <nav>
        <SearchButton
          onClick={() => {
            inputRef.current.focus();
          }}
        />
      </nav>
      <SearchInput ref={inputRef} />
    </>
  );
}

function SearchButton({ onClick }) {
  return <button onClick={onClick}>Search</button>;
}

function SearchInput({ ref }) {
  return <input ref={ref} placeholder="Looking for something?" />;
}
