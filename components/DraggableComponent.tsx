
import React from 'react';
import { AgentPart } from '../types';

interface DraggableComponentProps {
  part: AgentPart;
}

const DraggableComponent: React.FC<DraggableComponentProps> = ({ part }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    const payload = { id: part.id, type: part.type };
    e.dataTransfer.setData('application/json', JSON.stringify(payload));
    e.currentTarget.style.opacity = '0.4';
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.style.opacity = '1';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="flex items-center space-x-4 p-3 bg-gray-800 rounded-lg border border-gray-700 cursor-grab hover:bg-cyan-900/50 hover:border-cyan-500 transition-all duration-200"
      title={part.description}
    >
      <div className="text-cyan-400 flex-shrink-0">{part.icon}</div>
      <div>
        <p className="font-bold text-white text-sm">{part.name}</p>
        <p className="text-xs text-gray-400">{part.description}</p>
      </div>
    </div>
  );
};

export default DraggableComponent;
