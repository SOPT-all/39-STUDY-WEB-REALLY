export const initialState = {
  selectedId: 0,
  message: "이번 주도 아자잣 !!",
};

export function messengerReducer(state, action) {
  switch (action.type) {
    case "changed_selection":
      return {
        ...state,
        selectedId: action.contactId,
        message: "",
      };

    case "edited_message":
      return {
        ...state,
        message: action.message,
      };

    default:
      throw new Error("알 수 없는 Action: " + action.type);
  }
}
