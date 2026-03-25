import React, { useState } from 'react';

export default function InputArea({ onSend, options, status }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };

  // Se houver botões de escolha (Tipo botões multipla escolha do Typebot)
  if (options && options.length > 0) {
    return (
      <div className="w-full bg-[#f0f2f5] p-3 border-t border-gray-200">
        <div className="flex flex-col gap-2 max-w-[600px] mx-auto animate-fade-in">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onSend(opt.label, opt.value)}
              className="w-full py-3 bg-white text-wa-dark font-medium border border-gray-200 rounded-[20px] shadow-sm hover:bg-gray-50 active:scale-[0.98] transition-all"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f0f2f5] p-2.5 border-t border-gray-200 flex items-center justify-center">
      <div className="flex items-center w-full max-w-[600px] gap-2">
        <button className="text-gray-500 p-2">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M9.153 11.603c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962.644 1.962 1.439 1.962zm-3.204 1.362c-.026-.307-.131 5.218 6.063 5.551 6.066-.25 6.066-5.551 6.066-5.551-6.078 1.416-12.129 0-12.129 0zm11.363 1.108s-.669 1.959-5.051 1.959c-3.505 0-5.388-1.164-5.607-1.959 0 0 5.912 1.055 10.658 0zM11.804 1.011C5.609 1.011.978 6.033.978 12.228s4.826 10.761 11.021 10.761S23.02 18.423 23.02 12.228c.001-6.195-5.021-11.217-11.216-11.217zM12 21.354c-5.273 0-9.381-3.886-9.381-9.159s3.942-9.548 9.215-9.548 9.548 4.275 9.548 9.548c-.001 5.272-4.109 9.159-9.382 9.159zm3.108-9.751c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962.644 1.962 1.439 1.962z"></path></svg>
        </button>
        <form onSubmit={handleSubmit} className="flex-1 bg-white rounded-full flex items-center px-4 shadow-sm min-h-[44px]">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={status === 'bot-typing'}
            placeholder="Mensagem"
            className="flex-1 outline-none bg-transparent py-2 px-1 text-wa-text"
          />
        </form>
        {text ? (
          <button onClick={handleSubmit} className="bg-wa-dark text-white rounded-full w-[44px] h-[44px] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M1.101 21.757L23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z"></path></svg>
          </button>
        ) : (
          <button className="bg-wa-dark text-white rounded-full w-[44px] h-[44px] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11.999 14.942c2.001 0 3.531-1.53 3.531-3.531V4.35c0-2.001-1.53-3.531-3.531-3.531S8.469 2.349 8.469 4.35v7.061c0 2.001 1.53 3.531 3.53 3.531zm6.238-3.53c0 3.531-2.942 6.002-6.237 6.002s-6.237-2.471-6.237-6.002H3.761c0 4.001 3.178 7.297 7.061 7.885v3.884h2.354v-3.884c3.884-.588 7.061-3.884 7.061-7.885h-2z"></path></svg>
          </button>
        )}
      </div>
    </div>
  );
}
