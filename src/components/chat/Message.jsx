import React from 'react';

interface MessageProps {
  text: string;
  variant: 'user' | 'assistant';
}

export const Message: React.FC<MessageProps> = ({ text, variant }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div data-testid="message" className={`message-${variant}`}>
      <p>{text}</p>
      {variant === 'assistant' && (
        <button onClick={copyToClipboard}>Копировать</button>
      )}
    </div>
  );
};