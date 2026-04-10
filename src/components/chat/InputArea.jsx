import React, { useState } from 'react';

interface InputAreaProps {
  onSend: (text: string) => void;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && text.trim()) {
      handleSend();
    }
  };

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Введите сообщение..."
      />
      <button onClick={handleSend} disabled={!text.trim()}>
        Отправить
      </button>
    </div>
  );
};