import React, { useState } from 'react';

interface Chat {
  id: string;
  name: string;
}

interface SidebarProps {
  chats: Chat[];
  onDelete: (id: string) => void;
  onSelect: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ chats, onDelete, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Удалить чат "${name}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Поиск чатов..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {filteredChats.map(chat => (
          <li key={chat.id}>
            <span onClick={() => onSelect(chat.id)}>{chat.name}</span>
            <button onClick={() => handleDelete(chat.id, chat.name)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};