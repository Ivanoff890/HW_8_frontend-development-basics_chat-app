export interface Chat {
  id: string;
  name: string;
}

export interface Message {
  id: string;
  text: string;
  variant: 'user' | 'assistant';
}

export interface State {
  chats: Chat[];
  messages: Record<string, Message[]>;
  activeChatId: string | null;
}

export type Action =
  | { type: 'ADD_MESSAGE'; payload: { chatId: string; message: Message } }
  | { type: 'CREATE_CHAT'; payload: { name: string } }
  | { type: 'DELETE_CHAT'; payload: { chatId: string } }
  | { type: 'RENAME_CHAT'; payload: { chatId: string; newName: string } };

export const chatReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: {
          ...state.messages,
          [action.payload.chatId]: [
            ...(state.messages[action.payload.chatId] || []),
            action.payload.message,
          ],
        },
      };

    case 'CREATE_CHAT':
      const newChat: Chat = {
        id: Date.now().toString(),
        name: action.payload.name,
      };
      return {
        ...state,
        chats: [...state.chats, newChat],
        messages: { ...state.messages, [newChat.id]: [] },
      };

    case 'DELETE_CHAT':
      const newChats = state.chats.filter(chat => chat.id !== action.payload.chatId);
      const newMessages = { ...state.messages };
      delete newMessages[action.payload.chatId];
      return {
        ...state,
        chats: newChats,
        messages: newMessages,
        activeChatId: state.activeChatId === action.payload.chatId ? null : state.activeChatId,
      };

    case 'RENAME_CHAT':
      return {
        ...state,
        chats: state.chats.map(chat =>
          chat.id === action.payload.chatId
            ? { ...chat, name: action.payload.newName }
            : chat
        ),
      };

    default:
      return state;
  }
};