import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import MessageBubble from './components/MessageBubble';
import TypingIndicator from './components/TypingIndicator';
import InputArea from './components/InputArea';

const BOT_SCRIPT = [
  { id: 1, type: 'text', role: 'bot', content: 'Olá! Tudo bem?', delay: 1000 },
  { id: 2, type: 'text', role: 'bot', content: 'Eu me chamo TypeBot Virtual. Fui construído totalmente em React JS! 🚀', delay: 1500 },
  { id: 3, type: 'options', role: 'bot', options: [
      { label: 'Eu quero aprender a fazer isso', value: 'learn' },
      { label: 'Achei incrível!', value: 'awesome' }
    ], delay: 1200 
  }
];

export default function App() {
  const [messages, setMessages] = useState([]);
  const [scriptIndex, setScriptIndex] = useState(0);
  const [status, setStatus] = useState('idle'); // idle, bot-typing, user-input
  const [currentOptions, setCurrentOptions] = useState([]);
  
  const messagesEndRef = useRef(null);

  // Rolagem automática para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, status]);

  // Motor Lógico de Conversa
  useEffect(() => {
    if (scriptIndex < BOT_SCRIPT.length && status === 'idle') {
      const step = BOT_SCRIPT[scriptIndex];
      
      setStatus('bot-typing');
      
      setTimeout(() => {
        if (step.type === 'text') {
          setMessages(prev => [...prev, step]);
          setStatus('idle');
          setScriptIndex(prev => prev + 1);
        } else if (step.type === 'options') {
          setCurrentOptions(step.options);
          setStatus('user-input');
        }
      }, step.delay);
    }
  }, [scriptIndex, status]);

  const handleUserSend = (text, value) => {
    // Adiciona a mensagem do usuário na tela
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: text }]);
    setCurrentOptions([]);
    setStatus('bot-typing');
    
    // Simula uma resposta baseada na escolha do usuário
    setTimeout(() => {
      let botResponse = "Que legal que gostou! O próximo passo seria colocar isso online na Vercel igual a referência.";
      
      if (value === 'learn') {
        botResponse = "Perfeito! Você pode editar o array 'BOT_SCRIPT' dentro de App.jsx para criar seus próprios funis de venda/atendimento infinitos!";
      }

      setMessages(prev => [...prev, { 
        id: Date.now()+1, 
        role: 'bot', 
        content: botResponse 
      }]);
      setStatus('idle');
      
      // Aqui poderíamos avançar o scriptIndex se a árvore fosse linear
      setScriptIndex(99); 
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-wa-bg bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat">
      <Header />
      
      <div className="flex-1 overflow-y-auto pt-[70px] pb-4 px-2 sm:px-4 no-scrollbar">
        <div className="max-w-[600px] mx-auto flex flex-col justify-end min-h-full">
          {/* Encryption Notice */}
          <div className="flex justify-center mb-4">
            <div className="bg-[#ffeecd] text-[12.5px] text-gray-700 px-3 py-1.5 rounded-lg shadow-sm text-center max-w-[90%]">
              🔒 As mensagens e chamadas são protegidas com a criptografia de ponta a ponta.
            </div>
          </div>

          {messages.map((msg) => (
            <MessageBubble key={msg.id} role={msg.role} content={msg.content} animate={true} />
          ))}
          
          {status === 'bot-typing' && <TypingIndicator />}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      <InputArea onSend={handleUserSend} options={currentOptions} status={status} />
    </div>
  );
}
