
import React from 'react';
import { AgentPart, ComponentType } from '../types';
import DraggableComponent from './DraggableComponent';

interface ComponentTrayProps {
  parts: AgentPart[];
}

const ComponentTray: React.FC<ComponentTrayProps> = ({ parts }) => {
  const renderParts = (type: ComponentType) => {
    return parts
      .filter(part => part.type === type)
      .map(part => <DraggableComponent key={part.id} part={part} />);
  };

  const getTitle = (type: ComponentType) => {
    switch(type) {
      case ComponentType.MODEL: return 'Cerebros (Model)';
      case ComponentType.INSTRUCTION: return 'Chips de Instrucción';
      case ComponentType.TOOLS: return 'Módulos de Herramientas';
    }
  }

  return (
    <div className="bg-gray-900/50 p-6 rounded-2xl border border-cyan-500/30 shadow-lg h-full">
      <h2 className="text-xl font-orbitron text-center mb-4 text-cyan-300">BANCO DE COMPONENTES</h2>
      <div className="space-y-6">
        {[ComponentType.MODEL, ComponentType.INSTRUCTION, ComponentType.TOOLS].map(type => (
          <div key={type}>
            <h3 className="font-semibold text-gray-400 mb-3 border-b-2 border-gray-700 pb-1">{getTitle(type)}</h3>
            <div className="space-y-3">
              {renderParts(type)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComponentTray;
