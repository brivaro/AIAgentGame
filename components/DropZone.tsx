
import React, { useState } from 'react';
import { AgentPart, ComponentType } from '../types';
import DraggableComponent from './DraggableComponent';

interface DropZoneProps {
  type: ComponentType;
  onDrop: (type: ComponentType, partId: string) => void;
  part: AgentPart | null;
  label: string;
}

const DropZone: React.FC<DropZoneProps> = ({ type, onDrop, part, label }) => {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
    try {
        const droppedPart = JSON.parse(e.dataTransfer.getData('application/json')) as { id: string, type: ComponentType };
        if (droppedPart.type === type) {
          onDrop(type, droppedPart.id);
        }
    } catch(error) {
        console.error("Failed to parse dropped data", error);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-40 h-40 rounded-lg border-2 border-dashed flex flex-col items-center justify-center transition-all duration-200 ${
        isOver ? 'border-cyan-400 bg-cyan-900/30' : 'border-gray-600'
      }`}
    >
      {part ? (
        <DraggableComponent part={part} />
      ) : (
        <div className="text-center text-gray-500">
          <p className="font-bold">{label}</p>
          <p className="text-xs">Arrastra aquí</p>
        </div>
      )}
    </div>
  );
};

export default DropZone;
