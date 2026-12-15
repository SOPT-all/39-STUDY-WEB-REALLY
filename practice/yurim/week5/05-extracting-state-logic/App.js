import { useReducer } from "react";
import ContactList from "./ContactList.js";
import Chat from "./Chat.js";
import { initialState, messengerReducer } from "./messengerReducer.js";

const contacts = [
  { id: 0, name: "HWANG", email: "hwang@example.com" },
  { id: 1, name: "현영", email: "hyunyoung@example.com" },
  { id: 2, name: "쏘니", email: "sssssonny@example.com" },
];

export default function Messenger() {
  const [state, dispatch] = useReducer(messengerReducer, initialState);

  const contact = contacts.find((contact) => contact.id === state.selectedId);

  return (
    <section>
      <h1>Real:ly 동지s에게 메시지</h1>

      <ContactList
        contacts={contacts}
        selectedId={state.selectedId}
        dispatch={dispatch}
      />
      <Chat
        key={contact.id}
        contact={contact}
        message={state.message}
        dispatch={dispatch}
      />
    </section>
  );
}
