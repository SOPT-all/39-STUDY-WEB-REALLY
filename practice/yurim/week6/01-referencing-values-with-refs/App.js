import { useEffect, useRef, useState } from "react";

export default function Chat() {
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  function handleSend() {
    setIsSending(true);

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      setIsSending(false);
      alert(`Real:ly 동지에게 전송 완료!\n${text}`);
    }, 3000);
  }

  function handleUndo() {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setIsSending(false);
  }

  return (
    <section>
      <h1>Real:ly 메시지 전송함</h1>

      <label>
        메시지{" "}
        <input
          disabled={isSending}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </label>

      <button type="button" disabled={isSending} onClick={handleSend}>
        {isSending ? "전송 대기ing .." : "보내기"}
      </button>

      {isSending && (
        <button type="button" onClick={handleUndo}>
          잠깐, 취소할게요
        </button>
      )}
    </section>
  );
}
