
import React from 'react';

interface GameModalProps {
  onStart: () => void;
}

const GameModal: React.FC<GameModalProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-gray-900 border-2 border-cyan-500/50 rounded-xl shadow-2xl shadow-cyan-500/20 p-8 max-w-2xl w-full text-center transform scale-100 transition-transform duration-300">
        <h1 className="text-4xl font-orbitron font-bold text-cyan-400 mb-4">
          ¡Bienvenido a la Misión!
        </h1>
        <p className="text-gray-300 text-lg mb-6">
          Tu objetivo es convertirte en un Ingeniero de Agentes de IA. Aprenderás los conceptos clave del Módulo 2 construyendo tu primer agente: el "Agente Reloj".
        </p>
        <div className="text-left bg-gray-800/50 p-6 rounded-lg mb-8 space-y-4">
            <p><strong className="text-cyan-400">1. Selecciona Componentes:</strong> Elige un <span className="font-bold">Modelo (Cerebro)</span>, una <span className="font-bold">Instrucción (Chip)</span> y una <span className="font-bold">Herramienta (Módulo)</span> del banco de la derecha.</p>
            <p><strong className="text-cyan-400">2. Ensambla tu Agente:</strong> Arrastra cada componente al espacio correspondiente en el chasis del agente.</p>
            <p><strong className="text-cyan-400">3. Prueba tu Creación:</strong> Una vez ensamblado, usa la terminal para darle una tarea y ver si funciona como esperas.</p>
        </div>
        <button 
          onClick={onStart} 
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105 animate-pulse"
        >
          Iniciar Misión
        </button>
      </div>
    </div>
  );
};

export default GameModal;
