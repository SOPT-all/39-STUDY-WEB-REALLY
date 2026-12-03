export default function Chat({ contact, message, dispatch }) {
  return (
    <section>
      <p>받는 사람 {contact.name}</p>

      <label>
        메시지{" "}
        <textarea
          value={message}
          onChange={(event) => {
            dispatch({
              type: "edited_message",
              message: event.target.value,
            });
          }}
        />
      </label>

      <p>
        <button
          type="button"
          onClick={() => {
            alert(`${contact.email}에게 보낸 메시지\n${message}`);
          }}
        >
          보내기
        </button>
      </p>
    </section>
  );
}
