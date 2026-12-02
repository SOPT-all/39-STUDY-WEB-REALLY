export default function ContactList({ contacts, selectedId, dispatch }) {
  return (
    <ul>
      {contacts.map((contact) => (
        <li key={contact.id}>
          <button
            type="button"
            aria-pressed={selectedId === contact.id}
            onClick={() => {
              dispatch({
                type: "changed_selection",
                contactId: contact.id,
              });
            }}
          >
            {selectedId === contact.id ? (
              <strong>{contact.name}</strong>
            ) : (
              contact.name
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}
