import React, { useReducer } from 'react';
import { InputArea } from './components/chat/InputArea';
import { Message } from './components/chat/Message';
import { Sidebar } from './components/sidebar/Sidebar';

const initialState = {
  chats: [
    { id: '1', name: 'Работа' },
    { id: '2', name: 'Личное' },
  ],
  messages: {
    '1': [],
    '2': [],
  },
  activeChatId: '1',
};

const chatReducer = (state, action) => {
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

    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const handleSendMessage = (text) => {
    if (!state.activeChatId) return;

    const newMessage = {
      id: Date.now().toString(),
      text,
      variant: 'user',
    };

    dispatch({
      type: 'ADD_MESSAGE',
      payload: { chatId: state.activeChatId, message: newMessage },
    });

    setTimeout(() => {
      const assistantMessage = {
        id: Date.now().toString(),
        text: `Вы сказали: "${text}"`,
        variant: 'assistant',
      };
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { chatId: state.activeChatId, message: assistantMessage },
      });
    }, 1000);
  };

  const currentMessages = state.activeChatId
    ? state.messages[state.activeChatId] || []
    : [];

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '250px', borderRight: '1px solid #ccc', padding: '10px' }}>
        <Sidebar
          chats={state.chats}
          onDelete={(id) => dispatch({ type: 'DELETE_CHAT', payload: { chatId: id } })}
          onSelect={(id) => {
            // Выбор чата
          }}
        />
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '10px' }}>
        <h3>Чат: {state.activeChatId === '1' ? 'Работа' : state.activeChatId === '2' ? 'Личное' : 'Чат'}</h3>
        <div style={{ flex: 1, overflow: 'auto', marginBottom: '10px', border: '1px solid #eee', padding: '10px', borderRadius: '5px' }}>
          {currentMessages.map((msg) => (
            <Message key={msg.id} text={msg.text} variant={msg.variant} />
          ))}
        </div>
        <InputArea onSend={handleSendMessage} />
      </div>
    </div>
  );
}

export default App;