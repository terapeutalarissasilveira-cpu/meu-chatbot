import React from 'react';

export default function MessageBubble({ role, content, delay, animate }) {
  const isHost = role === 'bot';
  
  return (
    <div className={`flex w-full mb-2 ${isHost ? 'justify-start' : 'justify-end'} ${animate ? 'animate-fade-in' : ''}`}>
      <div 
        className={`relative max-w-[85%] sm:max-w-[75%] px-3 py-2 text-[15px] shadow-[0_1px_0.5px_rgba(11,20,26,.13)] ${
          isHost 
            ? 'bg-white rounded-lg rounded-tl-none text-wa-text' 
            : 'bg-wa-light rounded-lg rounded-tr-none text-wa-text'
        }`}
      >
        <span className="whitespace-pre-wrap leading-tight block">{content}</span>
        <span className="text-[11px] text-gray-500 float-right mt-1 ml-4 select-none">
          {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}
