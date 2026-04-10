import { chatReducer } from './chatReducer';

describe('chatReducer', () => {
  const initialState = {
    chats: [{ id: '1', name: 'Chat 1' }],
    messages: { '1': [] },
    activeChatId: '1',
  };

  it('ADD_MESSAGE — добавляет сообщение', () => {
    const newMessage = {
      id: 'm1',
      text: 'Hello',
      variant: 'user',
    };

    const newState = chatReducer(initialState, {
      type: 'ADD_MESSAGE',
      payload: { chatId: '1', message: newMessage },
    });

    expect(newState.messages['1']).toHaveLength(1);
    expect(newState.messages['1'][0]).toEqual(newMessage);
  });

  it('CREATE_CHAT — создаёт новый чат', () => {
    const newState = chatReducer(initialState, {
      type: 'CREATE_CHAT',
      payload: { name: 'New Chat' },
    });

    expect(newState.chats).toHaveLength(2);
    expect(newState.chats[1].name).toBe('New Chat');
  });

  it('DELETE_CHAT — удаляет чат', () => {
    const stateWithTwoChats = {
      chats: [
        { id: '1', name: 'Chat 1' },
        { id: '2', name: 'Chat 2' },
      ],
      messages: { '1': [], '2': [] },
      activeChatId: '2',
    };

    const newState = chatReducer(stateWithTwoChats, {
      type: 'DELETE_CHAT',
      payload: { chatId: '2' },
    });

    expect(newState.chats).toHaveLength(1);
    expect(newState.activeChatId).toBeNull();
  });

  it('RENAME_CHAT — переименовывает чат', () => {
    const newState = chatReducer(initialState, {
      type: 'RENAME_CHAT',
      payload: { chatId: '1', newName: 'Renamed' },
    });

    expect(newState.chats[0].name).toBe('Renamed');
  });
});