
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';

interface TerminalProps {
  messages: Message[];
  onSubmit: (prompt: string) => void;
  isReady: boolean;
  isLoading: boolean;
}

const Terminal: React.FC<TerminalProps> = ({ messages, onSubmit, isReady, isLoading }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && isReady && !isLoading) {
      onSubmit(input);
      setInput('');
    }
  };

  return (
    <div className="bg-black/80 rounded-lg border border-gray-700 shadow-lg h-96 flex flex-col">
      <div className="bg-gray-800 p-2 rounded-t-lg flex items-center">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-grow text-center text-sm text-gray-400">
          ADK Web Runner
        </div>
      </div>
      <div className="flex-grow p-4 overflow-y-auto font-mono text-sm">
        {messages.map((msg, index) => (
          <div key={index} className="mb-2">
            {msg.from === 'user' && (
              <div className="flex items-center">
                <span className="text-green-400 mr-2">&gt;</span>
                <span>{msg.text}</span>
              </div>
            )}
            {msg.from === 'agent' && (
              <p className="text-cyan-300 whitespace-pre-wrap">{msg.text}</p>
            )}
            {msg.from === 'system' && (
              <p className="text-yellow-400 italic whitespace-pre-wrap">{msg.text}</p>
            )}
          </div>
        ))}
         {isLoading && <div className="text-gray-400 animate-pulse">Agente pensando...</div>}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="border-t border-gray-700 p-2">
        <div className="flex items-center">
          <span className="text-green-400 mr-2">&gt;</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              !isReady ? 'Ensambla el agente para activar la terminal...' : 'Pregunta al agente... ej: ¿Qué hora es en París?'
            }
            disabled={!isReady || isLoading}
            className="bg-transparent w-full focus:outline-none text-white disabled:text-gray-600"
          />
        </div>
      </form>
    </div>
  );
};

export default Terminal;
