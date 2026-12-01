export default function Chat({ contact, message, dispatch }) {
  const handleSend = (e) => {
    alert(`Sent to ${contact.email}: ${message}`);
    dispatch({ type: "edited_message", message: "" });
  };

  return (
    <section className="chat">
      <textarea
        value={message}
        placeholder={"Chat to " + contact.name}
        onChange={(e) => {
          dispatch({
            type: "edited_message",
            message: e.target.value,
          });
        }}
      />
      <br />
      <button onClick={handleSend}>Send to {contact.email}</button>
    </section>
  );
}
